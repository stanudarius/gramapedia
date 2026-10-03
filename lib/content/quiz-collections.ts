import { toSentenceCase } from "@/lib/text";
import { cached } from "./cached";
import { questionsPath, theoryPath } from "./knowledge-graph";
import { getCategoryForSource } from "./quiz-categories";
import { quizBankIntroductions, quizTopics } from "./quiz-topics";
import { getQuestions } from "./questions";
import { getTheoryNodes } from "./theory";
import type { KnowledgeQuestion, TheoryNode } from "./types";

const MIN_INDEXED_QUESTIONS = 5;
const MIN_REVIEWED_QUESTIONS = 3;

function collectSourceIds(nodeId: string, nodes: TheoryNode[], visited = new Set<string>()): string[] {
  if (visited.has(nodeId)) return [];
  visited.add(nodeId);
  const node = nodes.find((item) => item.id === nodeId);
  if (!node) return [];

  return [
    ...node.sourceIds,
    ...node.childrenIds.flatMap((childId) => collectSourceIds(childId, nodes, visited)),
  ];
}

/** Matches questions linked to this lesson, or to one of its lessons, by editorial review. */
function isReviewedFor(node: TheoryNode) {
  const ids = new Set([node.id, ...node.childrenIds]);
  return (question: KnowledgeQuestion) => question.relatedIds.some((id) => ids.has(id));
}

export function getQuestionsForNode(nodeId: string) {
  const topic = quizTopics[nodeId];
  if (topic) {
    const questions = new Map(getQuestions().map((question) => [question.id, question]));
    return topic.questionIds.map((id) => {
      const question = questions.get(id);
      if (!question) throw new Error(`Unknown question ${id} in quiz topic ${nodeId}`);
      return question;
    });
  }

  const nodes = getTheoryNodes();
  const sourceIds = [nodeId, ...collectSourceIds(nodeId, nodes)];
  const sourceCategoryIds = sourceIds.flatMap((id) => getCategoryForSource(id) ?? []);
  const categoryIds = new Set([nodeId, ...sourceCategoryIds]);

  const questions = getQuestions().filter((question) => categoryIds.has(question.categoryId) || question.relatedIds.includes(nodeId));
  const node = nodes.find((item) => item.id === nodeId);
  if (!node) return questions;
  const isReviewed = isReviewedFor(node);
  // Category tags are broad: questions reviewed for this very lesson come first.
  return [
    ...questions.filter(isReviewed),
    ...questions.filter((question) => !isReviewed(question)),
  ];
}

// Category tags are broad: share identical banks instead of presenting them as
// separate lesson-specific selections. Explicitly reviewed topics stay independent.
function groupQuizCollections(): Map<string, string> {
  const groups = new Map<string, TheoryNode[]>();
  for (const node of getTheoryNodes()) {
    const questions = getQuestionsForNode(node.id);
    if (!questions.length) continue;
    const key = quizTopics[node.id] ? `topic:${node.id}` : questions.map(q => q.id).sort().join(",");
    const group = groups.get(key) ?? [];
    group.push(node);
    groups.set(key, group);
  }
  const collections = new Map<string, string>();
  for (const group of groups.values()) {
    const target = group.find(n => /^(FON|ORT|SIL|LEX|MOR|SIN)-/.test(n.id))
      ?? group.find(n => n.id === "GRA-ROOT")
      ?? group.find(n => n.id.startsWith("CUR-"))
      ?? group[0];
    for (const node of group) collections.set(node.id, target.id);
  }
  return collections;
}

/** Every lesson with questions → the lesson whose quiz page holds the same questions. */
export const getQuizCollectionMap = cached(() => [theoryPath, questionsPath], groupQuizCollections);

/** Up to `limit` questions for a lesson page; only the reviewed ones when there are enough of them. */
export function getPracticeQuestions(node: TheoryNode, limit = 8) {
  const reviewed = getQuestions().filter(isReviewedFor(node));
  return (reviewed.length >= MIN_REVIEWED_QUESTIONS ? reviewed : getQuestionsForNode(node.id)).slice(0, limit);
}

function getQuizCollectionId(nodeId: string): string | undefined {
  return getQuizCollectionMap().get(nodeId);
}

/** The complete bank already lives at /grile/, so it has no page of its own. */
export function getQuizCollectionPath(nodeId: string): string {
  const collectionId = getQuizCollectionId(nodeId);
  return !collectionId || collectionId === "GRA-ROOT" ? "/grile/" : `/grile/node/${collectionId}/`;
}

/** Nodes that have a page of their own under /grile/node/. */
export function getQuizCollectionNodes(): TheoryNode[] {
  return getTheoryNodes().filter((node) => node.id !== "GRA-ROOT" && getQuizCollectionId(node.id) === node.id);
}

export function getQuizCollection(node: TheoryNode) {
  // „S21 — Circumstanțialul de cauză” → „Circumstanțialul de cauză”; „5. SINTAXĂ” → „Sintaxă”
  const lessonTitle = toSentenceCase(node.title.replace(/^(?:S\d+ — |\d+\. )/, ""));
  const topic = quizTopics[node.id];
  if (topic) return { title: lessonTitle, introduction: topic.introduction, isIndexed: true };

  const questions = getQuestionsForNode(node.id);
  const categories = new Map(questions.map((question) => [question.categoryId, question.categoryLabel]));
  if (categories.size === 1) {
    const [[categoryId, title]] = categories;
    return {
      title,
      introduction: quizBankIntroductions[categoryId] ?? null,
      isIndexed: questions.length >= MIN_INDEXED_QUESTIONS,
    };
  }
  // Recaps repeat questions from the category lists: useful to practise, not to index.
  return {
    title: `${node.id.startsWith("SES-") ? "Recapitularea sesiunii" : "Recapitulare"}: ${lessonTitle}`,
    introduction: `Grile din: ${[...categories.values()].join(", ")}.`,
    isIndexed: false,
  };
}
