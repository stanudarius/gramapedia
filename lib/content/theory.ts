import fs from "node:fs";
import { stripMarkdown, truncate } from "@/lib/text";
import { cached } from "./cached";
import { linkIds, metadataValue, theoryPath } from "./knowledge-graph";
import type { TheoryNode } from "./types";
import { validateParentGraph } from "./validation.mjs";

function parseTheoryNodes(): TheoryNode[] {
  const content = fs.readFileSync(theoryPath, "utf8");
  const headings = Array.from(content.matchAll(/^#{2,4} `([^`]+)` — (.+)$/gm));

  const nodes = headings.map((heading, index) => {
    const start = heading.index! + heading[0].length;
    const end = headings[index + 1]?.index ?? content.length;
    const body = content.slice(start, end).trim();
    const parentValue = metadataValue(body, "parent");
    const parentId = linkIds(parentValue)[0] ?? (parentValue.replaceAll("`", "") || null);

    const childrenIds = [
      ...linkIds(metadataValue(body, "children")),
      ...linkIds(metadataValue(body, "lessons")),
    ];

    return {
      id: heading[1],
      title: heading[2],
      type: metadataValue(body, "tip") || "nod",
      body,
      parentId,
      childrenIds: Array.from(new Set(childrenIds)),
      relatedIds: linkIds(metadataValue(body, "related")),
      sourceIds: linkIds(metadataValue(body, "source")),
      curriculumIds: linkIds(metadataValue(body, "curriculum")),
    };
  });
  validateParentGraph(nodes, theoryPath);
  return nodes;
}

export const getTheoryNodes = cached(() => [theoryPath], parseTheoryNodes);

export function getTheoryNode(id: string): TheoryNode | null {
  return getTheoryNodes().find((node) => node.id === id) ?? null;
}

export function getTheoryUnits(): TheoryNode[] {
  return getTheoryNodes().filter((node) => /^CUR-\d+$/.test(node.id));
}

/** Nodes with a page of their own under /teorie/. */
export function getTheoryPages(): TheoryNode[] {
  return getTheoryNodes().filter((node) => /^(CUR|SES|LES|SUP|FON|ORT|SIL|LEX|MOR|SIN)-/.test(node.id));
}

export function getReadableTheoryBody(node: TheoryNode): string {
  if (node.id.startsWith("SES-")) {
    const allNodes = getTheoryNodes();
    const childBodies = node.childrenIds
      .map((childId) => allNodes.find((n) => n.id === childId))
      .filter((child): child is TheoryNode => Boolean(child))
      .map((child) => {
        const body = getReadableTheoryBody(child);
        if (!body) return "";
        return `## ${child.title}\n\n${body}`;
      })
      .filter(Boolean);

    if (childBodies.length > 0) {
      return childBodies.join("\n\n---\n\n");
    }
  }

  if (node.childrenIds.length > 0) return "";

  const marker = "### Conținut extras și normalizat";
  let content = node.body.includes(marker) ? node.body.slice(node.body.indexOf(marker) + marker.length) : node.body;

  // Strip developer implementation note that lives at the bottom of the file
  const implNote = "## Notă de implementare";
  if (content.includes(implNote)) {
    content = content.slice(0, content.indexOf(implNote));
  }

  return content
    .replace(/\$*\\?(?:r?ightarrow)\$*/gi, "→")
    .replace(/\$*\\?(?:l?eftarrow)\$*/gi, "←")
    .replace(/^- \*\*(?:tip|parent|children|lessons|notes|related|source|curriculum|status):\*\*.*$/gm, "")
    .split("\n")
    .filter((line) => line.trim() !== "---")
    .join("\n")
    .trim();
}

export function getTheoryExcerpt(node: TheoryNode) {
  const content = stripMarkdown(getReadableTheoryBody(node)
    .replace(/^#+\s+/gm, "")
    .replace(/^[=-]+\s*/gm, "")
    .replace(/!!(?:OBS|DAR)?!!\s*/gi, "")
    .replace(/Observa[tț]ie:\s*/gi, "")
    .replace(/➢/g, "—"))
    .replace(/\s+/g, " ")
    .trim();

  return truncate(content, 220);
}
