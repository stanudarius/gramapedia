import { readFile, writeFile } from "node:fs/promises";
import { getQuizCollectionMap, getQuizCollectionPath } from "../lib/content/quiz-collections.ts";

// Content is final at this point, so parse it once.
process.env.NODE_ENV = "production";

const redirects = [...getQuizCollectionMap()]
  .map(([source]) => [`/grile/node/${source}/`, getQuizCollectionPath(source)])
  .filter(([source, target]) => source !== target)
  .map(([source, target]) => `${source} ${target} 301`);
const base = await readFile("public/_redirects", "utf8");
await writeFile("out/_redirects", `${base}\n# Shared quiz banks (generated at build time)\n${redirects.join("\n")}\n`);
console.log(`Generated ${redirects.length} permanent quiz redirects.`);
