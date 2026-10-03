import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { getDilemmaCategories } from "../../lib/content/dilemma-categories.ts";
import { getDilemmas } from "../../lib/content/dilemmas.ts";
import { getQuestions } from "../../lib/content/questions.ts";
import { getPracticeQuestions, getQuestionsForNode, getQuizCollectionMap } from "../../lib/content/quiz-collections.ts";
import { quizTopics } from "../../lib/content/quiz-topics.ts";
import { getTheoryNode, getTheoryNodes } from "../../lib/content/theory.ts";
import { validateDilemma, validateParentGraph } from "../../lib/content/validation.mjs";

// The content does not change during the run, so parse it once.
process.env.NODE_ENV = "production";

const questions = getQuestions();
const theoryNodes = getTheoryNodes();
const theoryById = new Map(theoryNodes.map((node) => [node.id, node]));

test("invalid front matter names the file", () => {
  for (const data of [{ choices: "wrong" }, { examples: [1] }, { correct: 3 }, { reviewed_at: "invalid" }]) {
    assert.throws(() => validateDilemma(data, "broken.md"), /broken.md:/);
  }
  validateDilemma({ choices: ["a"], date: new Date("2025-01-15") }, "legacy.md");
  validateDilemma({}, "optional-fields.md");
});

test("broken lesson trees are refused", () => {
  const validate = (...nodes) => () => validateParentGraph(nodes, "graph.md");
  assert.throws(validate({ id: "a", parentId: "b" }, { id: "b", parentId: "a" }), /parent cycle/);
  assert.throws(validate({ id: "a", parentId: "missing" }), /missing parent/);
  assert.throws(validate({ id: "a" }, { id: "a" }), /duplicate node/);
});

test("lessons refer only to existing nodes", () => {
  for (const node of theoryNodes) {
    for (const id of [...node.sourceIds, ...node.relatedIds, ...node.curriculumIds]) {
      assert.ok(theoryById.has(id), `${node.id}: missing reference ${id}`);
    }
    for (const id of node.childrenIds) {
      assert.equal(theoryById.get(id)?.parentId, node.id, `${node.id}: invalid child ${id}`);
    }
    assert.equal((node.body.match(/^- \*\*tip:\*\*/gm) ?? []).length, 1, `${node.id}: duplicate lesson metadata`);
  }
});

test("quizzes sit in the chapter of their category, with the right count", () => {
  const quizDocument = readFileSync(new URL("../../content/grile-knowledge-graph.md", import.meta.url), "utf8");
  const chapterPattern = /^## `(GRI-[A-Z]+)` — (.+)\n(?<body>[\s\S]*?)(?=^## |(?![\s\S]))/gm;
  const count = (body) => Number(body.match(/^- \*\*count:\*\* (\d+)$/m)?.[1]);
  const [root, ...chapters] = quizDocument.matchAll(chapterPattern);
  assert.equal(count(root.groups.body), questions.length);
  assert.deepEqual(new Set(chapters.map(([, id]) => id)), new Set(questions.map(({ categoryId }) => categoryId)));
  for (const [, id, title, body] of chapters) {
    const members = questions.filter(({ categoryId }) => categoryId === id);
    const headings = Array.from(body.matchAll(/^### `(GRI-\d{3})`/gm), (match) => match[1]);
    assert.deepEqual(headings, members.map((question) => question.id), `${id}: misplaced questions`);
    assert.equal(count(body), members.length, `${id}: stale count`);
    assert.ok(members.every(({ categoryLabel }) => categoryLabel === title), `${id}: missing category label`);
  }
});

test("every quiz is complete, unique and has a single right answer", () => {
  // Numbers are part of the addresses, so none may disappear.
  assert.deepEqual(questions.map(({ number }) => number).sort((a, b) => a - b), questions.map((_, index) => index + 1));
  const categoryIds = new Set(questions.map(({ categoryId }) => categoryId));
  const normalize = (text) => text.toLocaleLowerCase("ro").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const signatures = new Map();
  for (const { id, number, prompt, options, answerKey, explanation, reviewedAt, relatedIds } of questions) {
    assert.equal(id, `GRI-${String(number).padStart(3, "0")}`);
    assert.ok(prompt.trim(), `${id}: missing prompt`);
    assert.ok(options.length >= 2, `${id}: missing choices`);
    assert.equal(options.map(({ label }) => label).join(""), "abcd".slice(0, options.length), `${id}: choices out of sequence`);
    assert.ok(options.some(({ label }) => label === answerKey), `${id}: the key matches no choice`);
    const texts = options.map(({ text }) => normalize(text));
    assert.ok(texts.every(Boolean), `${id}: empty choice`);
    assert.equal(new Set(options.map(({ text }) => text.replace(/[.;,]+$/, "").trim())).size, options.length, `${id}: duplicate choices`);
    assert.ok(explanation, `${id}: missing explanation`);
    assert.match(reviewedAt, /^\d{4}-\d{2}-\d{2}$/, `${id}: missing review date`);
    for (const related of relatedIds) assert.ok(theoryById.has(related) || categoryIds.has(related), `${id}: missing reference ${related}`);
    const signature = JSON.stringify([normalize(prompt), texts.sort()]);
    assert.ok(!signatures.has(signature), `${id} duplicates ${signatures.get(signature)}`);
    signatures.set(signature, id);
  }
});

test("topic quizzes stay focused and match their lesson", () => {
  for (const [nodeId, topic] of Object.entries(quizTopics)) {
    assert.ok(theoryById.has(nodeId), `Missing theory for ${nodeId}`);
    const ids = getQuestionsForNode(nodeId).map(({ id }) => id);
    assert.deepEqual(ids, topic.questionIds);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(ids.length > 0 && ids.length < 20, `${nodeId}: ${ids.length} questions`);
  }
  // Lessons with enough reviewed questions show only those.
  assert.ok(getPracticeQuestions(getTheoryNode("SES-S19")).every(({ relatedIds }) => relatedIds.some((id) => id.startsWith("LES-S19") || id === "SES-S19")));
});

test("quiz lists with the same questions share one address", () => {
  const collections = getQuizCollectionMap();
  const signatures = new Set();
  const signature = (id) => getQuestionsForNode(id).map((question) => question.id).sort().join();
  for (const [source, target] of collections) {
    assert.equal(collections.get(target), target, "Redirects must resolve in one step");
    assert.equal(signature(source), signature(target), `Redirect must preserve all questions: ${source}`);
    if (source !== target) continue;
    assert.ok(!signatures.has(signature(source)), `Duplicate bank: ${source}`);
    signatures.add(signature(source));
  }
});

test("dilemmas have one right choice and examples of their own", () => {
  const categories = getDilemmaCategories().map(({ name }) => name);
  const normalize = (value) => value.trim().replace(/[.!?]+$/, "");
  for (const { id, category, choices, correctChoice, answer, correct, wrong, examples, questionTitle } of getDilemmas()) {
    assert.ok(categories.includes(category), `${id}: unknown category ${category}`);
    assert.equal(choices.filter((choice) => normalize(choice) === normalize(correctChoice)).length, 1, `${id}: one correct choice required`);
    assert.notEqual(normalize(wrong), normalize(correct), id);
    const lowerCase = (value) => normalize(value).toLocaleLowerCase("ro");
    const texts = [...new Set([answer, correct, wrong].map(lowerCase)), ...examples.map(lowerCase)];
    assert.equal(new Set(texts).size, texts.length, `${id}: examples must add new content`);
    assert.doesNotMatch(questionTitle, /(?:Care|Cum|Când) [^?]*$/, `${id}: the question needs a question mark`);
  }
});
