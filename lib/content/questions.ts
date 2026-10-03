import fs from "node:fs";
import { cached } from "./cached";
import { linkIds, metadataValue, questionsPath } from "./knowledge-graph";
import type { KnowledgeQuestion, QuestionSummary } from "./types";

function cleanQuestionBody(value: string): string {
  return value
    .replace(/\n\s*\d+\s*\n/g, "\n")
    .replace(/\n-{3,}\n/g, "\n")
    .trim();
}

function parseOptions(body: string): KnowledgeQuestion["options"] {
  const regex = /(?:(?:^|\n)\s*([a-d])[.)]\s*|\s+([a-d])\)\s*|\|\s*([a-d])[.)]\s*|\s+([a-d])\.\s+(?![A-Z]\.))/gi;
  const matches = Array.from(body.matchAll(regex));
  if (matches.length < 2) return [];

  return matches.map((match, index) => {
    const label = (match[1] || match[2] || match[3] || match[4]).toLowerCase();
    const start = match.index! + match[0].length;
    const end = matches[index + 1]?.index ?? body.length;
    return {
      label,
      text: body.slice(start, end).replace(/\s+/g, " ").replace(/\|/g, "").trim(),
    };
  });
}

function parseQuestions(): KnowledgeQuestion[] {
  const content = fs.readFileSync(questionsPath, "utf8");
  const categoryHeadings = Array.from(content.matchAll(/^## `(GRI-[A-Z]+)` — (.+)$/gm));
  const categoryLabels = new Map(categoryHeadings.map((match) => [match[1], match[2]]));
  const headings = Array.from(content.matchAll(/^### `(GRI-\d{3})` — Întrebarea (\d+)$/gm));

  return headings.map((heading, index) => {
    const start = heading.index! + heading[0].length;
    const end = headings[index + 1]?.index ?? content.length;
    const rawBlock = content.slice(start, end);
    let block = rawBlock.split("\n## Notă de implementare")[0];
    block = block.split(/\n---+/)[0]; // Prevent bleed to next section
    block = block.split(/\n## /)[0];
    const questionStart = block.indexOf("#### Enunț și variante");
    const body = cleanQuestionBody(questionStart >= 0 ? block.slice(questionStart + "#### Enunț și variante".length) : block);
    const primaryCategory = linkIds(metadataValue(block, "primary_category"))[0] ?? "GRI-ROOT";

    const firstOptionMatch = body.match(/(?:^|\n|\s|\|)[a-d][.)]\s*/i);
    const firstOptionIndex = firstOptionMatch ? firstOptionMatch.index! : -1;
    const rawPrompt = firstOptionIndex >= 0 ? body.slice(0, firstOptionIndex) : body;
    const prompt = rawPrompt
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .join("\n")
      .replace(/:$/, "")
      .trim();

    return {
      id: heading[1],
      number: Number(heading[2]),
      categoryId: primaryCategory,
      categoryLabel: categoryLabels.get(primaryCategory) ?? "Grile de antrenament",
      prompt,
      options: parseOptions(body),
      answerKey: metadataValue(block, "answer_key").replaceAll("`", "").toLowerCase().trim(),
      explanation: metadataValue(block, "explanation"),
      reviewedAt: metadataValue(block, "reviewed_at"),
      relatedIds: linkIds(metadataValue(block, "related")),
    };
  });
}

export const getQuestions = cached(() => [questionsPath], parseQuestions);

export const toQuestionSummary = ({ id, number, categoryLabel, prompt, options }: KnowledgeQuestion): QuestionSummary =>
  ({ id, number, categoryLabel, prompt, options });

export function getQuestion(id: string): KnowledgeQuestion | null {
  return getQuestions().find((question) => question.id === id) ?? null;
}
