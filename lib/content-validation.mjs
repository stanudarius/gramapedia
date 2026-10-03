export function validateDilemma(data, fileName) {
  const fail = (field, expected) => {
    throw new Error(`${fileName}: ${field} must be ${expected}`);
  };
  for (const field of ["category", "prompt", "correct", "wrong", "correct_choice", "short_rule", "card_summary",
    "question_title", "seo_title", "meta_title", "seo_description", "meta_description"]) {
    if (data[field] != null && typeof data[field] !== "string") fail(field, "a string");
  }
  for (const field of ["choices", "examples", "related_ids"]) {
    if (data[field] != null && (!Array.isArray(data[field]) || data[field].some(value => typeof value !== "string"))) {
      fail(field, "an array of strings");
    }
  }
  for (const field of ["date_published", "date", "reviewed_at"]) {
    const value = data[field];
    if (value != null && (!(typeof value === "string" || value instanceof Date) ||
      !Number.isFinite(new Date(value).getTime()))) fail(field, "a valid date");
  }
}

export function validateParentGraph(nodes, fileName) {
  const byId = new Map();
  for (const node of nodes) {
    if (byId.has(node.id)) throw new Error(`${fileName}: duplicate node ${node.id}`);
    byId.set(node.id, node);
  }
  const done = new Set();
  for (const node of nodes) {
    const visiting = new Set();
    let current = node;
    while (current && !done.has(current.id)) {
      if (visiting.has(current.id)) throw new Error(`${fileName}: parent cycle at ${current.id}`);
      visiting.add(current.id);
      if (current.parentId && !byId.has(current.parentId)) {
        throw new Error(`${fileName}: ${current.id} has missing parent ${current.parentId}`);
      }
      current = byId.get(current.parentId);
    }
    for (const id of visiting) done.add(id);
  }
}
