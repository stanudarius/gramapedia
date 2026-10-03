import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ContestEdition } from "./types";

const competitionsDirectory = path.join(process.cwd(), "content", "competitions");

/** Contest editions, oldest first. */
export function getCompetitions(): ContestEdition[] {
  return fs.readdirSync(competitionsDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const { data } = matter(fs.readFileSync(path.join(competitionsDirectory, fileName), "utf8"));
      const { edition, year, date, poster, posterAlt, subjectUrl, rubricUrl } = data as ContestEdition;
      return { edition, year, date, poster, posterAlt, subjectUrl, rubricUrl };
    })
    .sort((a, b) => Number(a.year) - Number(b.year));
}
