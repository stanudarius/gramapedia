import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validateDilemma, validateParentGraph } from "../lib/content-validation.mjs";
import { getDilemmas, getDilemmaCategories, categoryToSlug, slugToCategory } from "../lib/content.ts";
import { quizTopics } from "../lib/quiz-topics.ts";
import { getQuestions, getQuizCollectionMap, getQuestionsForNode, getTheoryNode, getTheoryNodes } from "../lib/knowledge.ts";

for (const data of [{ choices: "wrong" }, { examples: [1] }, { correct: 3 }, { reviewed_at: "invalid" }]) {
  assert.throws(() => validateDilemma(data, "broken.md"), /broken.md:/);
}
validateDilemma({ choices: ["a"], date: new Date("2025-01-15") }, "legacy.md");
validateDilemma({}, "legacy-optional-fields.md");
assert.throws(() => validateParentGraph([
  { id: "a", parentId: "b" }, { id: "b", parentId: "a" },
], "graph.md"), /parent cycle/);
assert.throws(() => validateParentGraph([{ id: "a", parentId: "missing" }], "graph.md"), /missing parent/);
assert.throws(() => validateParentGraph([{ id: "a" }, { id: "a" }], "graph.md"), /duplicate node/);
for (const category of getDilemmaCategories()) assert.equal(slugToCategory(categoryToSlug(category)), category);
assert.ok(getDilemmas().length > 0);
assert.ok(getTheoryNodes().length > 0);
console.log("Content validation and existing content passed.");

for (const [nodeId, topic] of Object.entries(quizTopics)) {
  assert.ok(getTheoryNode(nodeId), `Missing theory for ${nodeId}`);
  const ids = getQuestionsForNode(nodeId).map(question => question.id);
  assert.deepEqual(ids, topic.questionIds);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.length > 0 && ids.length < 20, "Topic quizzes must stay focused");
}

const collections = getQuizCollectionMap();
const signatures = new Set();
for (const [source, target] of collections) {
  assert.equal(collections.get(target), target, "Redirects must resolve in one step");
  const ids = id => getQuestionsForNode(id).map(q => q.id).sort();
  assert.deepEqual(ids(source), ids(target), `Redirect must preserve all questions: ${source}`);
  if (source === target) {
    const signature = ids(source).join(",");
    assert.ok(!signatures.has(signature), `Duplicate bank: ${source}`);
    signatures.add(signature);
  }
}
assert.equal(collections.get("LES-S3-01"), "LEX-001");
assert.equal(collections.get("LES-S3-02"), "LEX-001");
assert.equal(collections.get("LES-S18-CI-02"), "LES-S18-CI-02");
console.log(`${collections.size} quiz routes consolidated into ${signatures.size} distinct banks.`);

const questions = getQuestions();
assert.equal(questions.length, 451, "Keep stable question IDs during editorial revisions");
assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
const quizDocument = readFileSync(new URL("../content/grile-knowledge-graph.md", import.meta.url), "utf8");
const chapterPattern = /^## `(GRI-[A-Z]+)` — (.+)\n(?<body>[\s\S]*?)(?=^## |(?![\s\S]))/gm;
const chapters = [...quizDocument.matchAll(chapterPattern)].filter(chapter => chapter[1] !== "GRI-ROOT");
const chapterIds = new Set(chapters.map(chapter => chapter[1]));
assert.deepEqual(chapterIds, new Set(questions.map(q => q.categoryId)));
const theoryNodes = getTheoryNodes();
const theoryById = new Map(theoryNodes.map(node => [node.id, node]));
for (const [, id, title, body] of chapters) {
  const members = questions.filter(question => question.categoryId === id);
  const headings = [...body.matchAll(/^### `(GRI-\d{3})`/gm)].map(match => match[1]);
  assert.deepEqual(headings, members.map(question => question.id), `${id}: misplaced questions`);
  assert.equal(Number(body.match(/^- \*\*count:\*\* (\d+)$/m)?.[1]), members.length, `${id}: stale count`);
  assert.ok(members.every(question => question.categoryLabel === title), `${id}: missing category label`);
}
const questionSignatures = new Map();
const normalizeQuestion = text => text.toLocaleLowerCase("ro").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
for (const question of questions) {
  const signature = JSON.stringify([normalizeQuestion(question.prompt), question.options.map(option => normalizeQuestion(option.text)).sort()]);
  assert.ok(!questionSignatures.has(signature), `${question.id} duplicates ${questionSignatures.get(signature)}`);
  questionSignatures.set(signature, question.id);
  assert.ok(question.prompt.trim(), `${question.id}: missing prompt`);
  assert.equal(question.id, `GRI-${String(question.number).padStart(3, "0")}`);
  for (const id of question.relatedIds) {
    assert.ok(theoryById.has(id) || chapterIds.has(id), `${question.id}: missing reference ${id}`);
  }
  assert.ok(question.options.length >= 2, `${question.id}: missing choices`);
  assert.equal(question.options.map(option => option.label).join(""), "abcd".slice(0, question.options.length), `${question.id}: choices out of sequence`);
  assert.equal(question.options.filter(option => option.label === question.answerKey).length, 1, `${question.id}: key must match one choice`);
  const texts = question.options.map(option => option.text.replace(/[.;,]+$/, "").trim());
  assert.ok(texts.every(Boolean), `${question.id}: empty choice`);
  assert.equal(new Set(texts).size, texts.length, `${question.id}: duplicate choices`);
  if (question.explanation) assert.ok(!question.prompt.includes(question.explanation), `${question.id}: explanation leaked into prompt`);
}
for (const node of theoryNodes) {
  for (const id of [...node.sourceIds, ...node.relatedIds, ...node.curriculumIds]) {
    assert.ok(theoryById.has(id), `${node.id}: missing reference ${id}`);
  }
  for (const id of node.childrenIds) {
    assert.equal(theoryById.get(id)?.parentId, node.id, `${node.id}: invalid child ${id}`);
  }
  assert.equal((node.body.match(/^- \*\*tip:\*\*/gm) ?? []).length, 1, `${node.id}: duplicate lesson metadata`);
}
const normalizeChoice = value => value.trim().replace(/[.!?]+$/, "");
for (const dilemma of getDilemmas()) {
  assert.equal(dilemma.choices.filter(choice => normalizeChoice(choice) === normalizeChoice(dilemma.correctChoice)).length, 1, `${dilemma.id}: one correct choice required`);
  assert.notEqual(normalizeChoice(dilemma.wrong), normalizeChoice(dilemma.correct));
  const examplesAndVerdicts = [...new Set([dilemma.answer, dilemma.correct, dilemma.wrong].map(value => normalizeChoice(value).toLocaleLowerCase("ro"))),
    ...dilemma.examples.map(value => normalizeChoice(value).toLocaleLowerCase("ro"))];
  assert.equal(new Set(examplesAndVerdicts).size, examplesAndVerdicts.length, `${dilemma.id}: examples must add new content`);
}
// Regression: the same article construction must not be graded as two different parts of speech.
for (const id of ["GRI-084", "GRI-323"]) {
  const q = questions.find(question => question.id === id);
  assert.match(q.options.find(option => option.label === q.answerKey).text, /articol nehotărât/);
}
const currentPlural = questions.find(q => q.id === "GRI-208");
assert.equal(currentPlural.options.find(option => option.label === currentPlural.answerKey).text, "secerătoare, tei, unchi");
const indirectContrast = questions.find(q => q.id === "GRI-291");
assert.equal(indirectContrast.options.find(option => option.label === indirectContrast.answerKey).text, "complement prepozițional");
console.log(`Validated ${questions.length} questions, ${questions.filter(q => q.explanation).length} editorial explanations, dilemma choices and unique theory blocks.`);
