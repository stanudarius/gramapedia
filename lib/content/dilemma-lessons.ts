import { getDilemmasByCategory } from "./dilemmas";
import { getTheoryNode, getTheoryNodes } from "./theory";
import type { GrammarCase } from "./types";

/** The lesson of a dilemma, when it is more precise than the lesson of its category. */
const lessonByDilemma: Record<string, string> = Object.fromEntries(Object.entries({
  "LES-S23-02": ["virgula-dar", "dilema-ci-nu-dar", "vocativ"],
  "MOR-001": ["cincizeci-si-una", "patru-sute", "dilema-doi-suspecti"],
  "MOR-002": ["al-carui", "dilema-al-carui-avocat", "dilema-a-carei-activitate", "dilema-a-carei-masina", "dilema-ai-carui-colegi", "dilema-ale-carui-declaratii"],
  "MOR-005": ["artificiu", "serviciu"],
  "MOR-006": ["sa-fii", "creeaza", "concentreaza", "apropii-sau-apropi"],
  "ORT-001": ["niciun", "intr-adevar", "maximum"],
  "SIN-001": ["pe-care", "subiect-predicat"],
}).flatMap(([nodeId, dilemmaIds]) => dilemmaIds.map((id) => [id, nodeId])));

const lessonByCategory: Record<string, string> = {
  "Punctuație": "LES-S23-02",
  "Ortografie": "ORT-001",
  "Morfologie": "MOR-005",
  "Sintaxă": "SIN-001",
  "Lexicosemantică": "LEX-001",
};

export function getTheoryNodeIdForDilemma(dilemma: GrammarCase): string {
  return lessonByDilemma[dilemma.id] ?? lessonByCategory[dilemma.category];
}

/** Dilemmas chosen for a lesson or for the notes it comes from; other lessons show the first ones of their category. */
const featuredDilemmas: Record<string, string[]> = {
  "MOR-001": ["cincizeci-si-una", "patru-sute", "dilema-doi-suspecti"],
  "MOR-006": ["sa-fii", "creeaza", "concentreaza", "apropii-sau-apropi", "dilema-s-a-bazat-pe"],
  "LEX-001": ["artificiu", "abuza-de", "dilema-adoptata", "dilema-monopol-exclusiv"],
  "LES-S3-07": ["artificiu", "abuza-de", "dilema-adoptata", "dilema-monopol-exclusiv"],
};

const categoryByChapter: Record<string, string> = {
  "FON": "Ortografie",
  "ORT": "Ortografie",
  "SIL": "Ortografie",
  "LEX": "Lexicosemantică",
  "MOR": "Morfologie",
  "SIN": "Sintaxă",
  "CUR-01": "Ortografie",
  "CUR-02": "Lexicosemantică",
  "CUR-03": "Morfologie",
  "CUR-04": "Morfologie",
  "CUR-05": "Sintaxă",
  "CUR-06": "Ortografie",
};

function getDilemmaCategoryForNode(nodeId: string): string | undefined {
  if (nodeId === "LES-S23-02") return "Punctuație";
  const nodes = new Map(getTheoryNodes().map((node) => [node.id, node]));
  // Lessons take the category of their curriculum unit.
  for (let node = nodes.get(nodeId); node; node = nodes.get(node.parentId ?? "")) {
    const category = categoryByChapter[node.id] ?? categoryByChapter[node.id.split("-")[0]];
    if (category) return category;
  }
  return undefined;
}

export function getDilemmasForTheoryNode(nodeId: string, limit: number): GrammarCase[] {
  const category = getDilemmaCategoryForNode(nodeId);
  if (!category) return [];
  const dilemmas = getDilemmasByCategory(category);
  const featuredIds = [nodeId, ...(getTheoryNode(nodeId)?.sourceIds ?? [])].flatMap((id) => featuredDilemmas[id] ?? []);
  const featured = dilemmas.filter(({ id }) => featuredIds.includes(id));
  return (featured.length > 0 ? featured : dilemmas).slice(0, limit);
}
