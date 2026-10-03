import path from "node:path";

/** Helpers for the two Markdown knowledge graphs: lessons and quizzes. */

export const theoryPath = path.join(process.cwd(), "content", "teorie-knowledge-graph.md");
export const questionsPath = path.join(process.cwd(), "content", "grile-knowledge-graph.md");

/** `[[MOR-001]], [[MOR-002]]` → `["MOR-001", "MOR-002"]` */
export function linkIds(value: string): string[] {
  return Array.from(value.matchAll(/\[\[([^\]]+)\]\]/g), (match) => match[1]);
}

/** Value of a `- **label:** value` line, or an empty string. */
export function metadataValue(body: string, label: string): string {
  const pattern = new RegExp(`^- \\*\\*${label}:\\*\\*\\s*(.+)$`, "m");
  return body.match(pattern)?.[1]?.trim() ?? "";
}
