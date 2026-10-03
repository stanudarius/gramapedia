import { readFile, writeFile } from "node:fs/promises";
import { getQuizCollectionMap } from "../lib/knowledge.ts";

const redirects = [...getQuizCollectionMap()]
  .filter(([source, target]) => source !== target)
  .map(([source, target]) => `/grile/node/${source}/ /grile/node/${target}/ 301`);
const base = await readFile("public/_redirects", "utf8");
await writeFile("out/_redirects", `${base}\n# Shared quiz banks (generated at build time)\n${redirects.join("\n")}\n`);
console.log(`Generated ${redirects.length} permanent quiz redirects.`);
