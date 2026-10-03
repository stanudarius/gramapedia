import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cached } from "./cached";
import type { GrammarCase } from "./types";
import { validateDilemma } from "./validation.mjs";

const dilemmasDirectory = path.join(process.cwd(), "content", "dilemmas");

function cleanTerm(str: string): string {
  if (!str) return '';
  return str.replace(/^[«„"]|[»”"]$/g, '').replace(/\.$/, '').trim();
}

const normalizeExample = (text: string) => text.trim().replace(/[.!?]+$/, "").toLocaleLowerCase("ro");

function getDistinctExamples(examples: string[], verdicts: string[]) {
  const seen = new Set(verdicts.map(normalizeExample));
  return examples.filter(example => {
    const key = normalizeExample(example);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function listDilemmaFiles(): string[] {
  if (!fs.existsSync(dilemmasDirectory)) throw new Error(`Missing content directory: ${dilemmasDirectory}`);
  return fs.readdirSync(dilemmasDirectory)
    .filter(fileName => fileName.endsWith(".md"))
    .map(fileName => path.join(dilemmasDirectory, fileName));
}

function parseDilemmas(): GrammarCase[] {
  return listDilemmaFiles()
    .map(fullPath => {
      const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));
      validateDilemma(data, fullPath);
      const correct = cleanTerm(data.correct || data.correct_choice || data.short_rule || '');
      const wrongChoice = (data.choices || []).find((c: string) => cleanTerm(c).toLowerCase() !== correct.toLowerCase());
      const wrong = cleanTerm(data.wrong || wrongChoice || '');
      const answer = data.short_rule || correct;

      const datePublished = (data.date_published || data.date || data.reviewed_at)
        ? new Date(data.date_published || data.date || data.reviewed_at).toISOString()
        : undefined;
      const reviewedBy = data.reviewed_by ? String(data.reviewed_by) : (data.author ? String(data.author) : undefined);
      const reviewedAt = data.reviewed_at ? String(data.reviewed_at) : undefined;

      return {
        id: path.basename(fullPath, ".md"),
        category: data.category || 'Morfologie',
        prompt: data.prompt || '',
        answer,
        rule: content.trim(),
        cardSummary: data.card_summary?.trim() || undefined,
        examples: getDistinctExamples(data.examples || [], [answer, correct, wrong]),
        choices: data.choices || [],
        correctChoice: data.correct_choice || correct,
        wrong,
        correct,
        questionTitle: data.question_title || data.prompt || '',
        seoTitle: data.seo_title || undefined,
        seoDescription: data.seo_description || undefined,
        relatedIds: data.related_ids || [],
        datePublished,
        reviewedBy,
        reviewedAt,
        isStylePreference: data.style_preference === true,
      };
    })
    .sort((a, b) => a.id.localeCompare(b.id, 'ro'));
}

export const getDilemmas = cached(listDilemmaFiles, parseDilemmas);

export function getDilemma(id: string): GrammarCase | undefined {
  return getDilemmas().find(d => d.id === id);
}

export function getDilemmasByCategory(category: string): GrammarCase[] {
  return getDilemmas().filter(d => d.category.toLowerCase() === category.toLowerCase());
}

export function getRelatedDilemmas(dilemma: GrammarCase, limit = 4, excludeIds: readonly string[] = []): GrammarCase[] {
  const excluded = new Set([dilemma.id, ...excludeIds]);
  const all = getDilemmas();
  const allMap = new Map(all.map(d => [d.id, d]));

  const direct = (dilemma.relatedIds || [])
    .map(id => allMap.get(id))
    .filter((d): d is GrammarCase => d !== undefined && !excluded.has(d.id));

  if (direct.length >= limit) {
    return direct.slice(0, limit);
  }

  // Add same-category dilemmas
  const sameCategory = all.filter(
    d => !excluded.has(d.id) && d.category === dilemma.category && !direct.some(item => item.id === d.id)
  );

  return [...direct, ...sameCategory].slice(0, limit);
}
