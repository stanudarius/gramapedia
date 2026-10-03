/** Quiz categories and the reference lesson of each; that lesson's quiz list is the whole category. */
const lessonByCategory: Record<string, string> = {
  "GRI-FON": "FON-001",
  "GRI-ORT": "ORT-001",
  "GRI-VOC": "LEX-001",
  "GRI-NUM": "MOR-001",
  "GRI-PRON": "MOR-002",
  "GRI-ART": "MOR-003",
  "GRI-ADJ": "MOR-004",
  "GRI-SUBST": "MOR-005",
  "GRI-VERB": "MOR-006",
  "GRI-ADV": "MOR-007",
  "GRI-CONJ": "MOR-008",
  "GRI-PREP": "MOR-009",
  "GRI-INT": "MOR-010",
  "GRI-SINT": "SIN-001",
};

/** Morphology has a category for each lesson; elsewhere a whole chapter shares one. */
const sourceGroup = (nodeId: string) => (nodeId.startsWith("MOR-") ? nodeId : nodeId.split("-")[0]);

const categoryBySourceGroup = new Map([
  ...Object.entries(lessonByCategory).map(([categoryId, nodeId]): [string, string] => [sourceGroup(nodeId), categoryId]),
  ["SIL", "GRI-FON"], // syllables are practised together with phonetics
]);

export function getLessonIdForCategory(categoryId: string): string {
  return lessonByCategory[categoryId];
}

export function getCategoryForSource(nodeId: string): string | undefined {
  return categoryBySourceGroup.get(sourceGroup(nodeId));
}
