import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { validateDilemma } from '../lib/content/validation.mjs';

export const liveDir = path.resolve('content/dilemmas');
export const pendingDir = path.resolve('content/pending-review');
const categories = JSON.parse(fs.readFileSync(new URL('../content/dilemma-categories.json', import.meta.url), 'utf8')).map(({ name }) => name);

const diacritics = { ş: 'ș', Ş: 'Ș', ţ: 'ț', Ţ: 'Ț' };
export const cleanText = value => value.normalize('NFC').replace(/[şŞţŢ]/g, letter => diacritics[letter]).trim();
export const slugify = value => cleanText(value).toLocaleLowerCase('ro').normalize('NFD')
  .replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const normalizeForm = value => cleanText(value).toLocaleLowerCase('ro').replace(/\s+/g, ' ');

export function requireSlug(value = '') {
  const slug = value.trim().replace(/\.md$/, '');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error('Slug invalid. Folosește litere mici, cifre și cratime.');
  return slug;
}

export function readCard(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  validateDilemma(data, path.relative(process.cwd(), filePath));
  return { id: path.basename(filePath, '.md'), filePath, raw, data, content: content.trim() };
}

export function readCards(directory, { optional = false } = {}) {
  if (optional && !fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true })
    .filter(entry => entry.isFile() && entry.name.endsWith('.md'))
    .map(entry => entry.name).sort()
    .map(file => readCard(path.join(directory, file)));
}

export function validateDraft({ data, content }, file) {
  validateDilemma(data, file);
  if (!categories.includes(data.category)) throw new Error(`${file}: categorie invalidă. Alege dintre ${categories.join(', ')}.`);
  if (!data.correct?.trim() || !data.wrong?.trim() || !data.prompt?.trim() || !content.trim()) {
    throw new Error(`${file}: enunțul, formele și regula sunt obligatorii.`);
  }
  const correct = normalizeForm(data.correct);
  if (correct === normalizeForm(data.wrong)) throw new Error(`${file}: cele două forme trebuie să difere.`);
  const choices = data.choices?.map(normalizeForm) ?? [];
  const key = data.correct_choice && normalizeForm(data.correct_choice);
  if (!key || key !== correct || choices.filter(choice => choice === key).length !== 1 || new Set(choices).size !== choices.length || choices.length < 2) {
    throw new Error(`${file}: variantele trebuie să fie distincte, cu un răspuns corect în listă.`);
  }
}

export function createDraft(input, { skipExisting = false } = {}) {
  const correct = cleanText(input.correct);
  const wrong = cleanText(input.wrong);
  const rule = cleanText(input.rule);
  const slug = requireSlug(input.slug ?? slugify(`${correct}-vs-${wrong}`));
  const filePath = path.join(pendingDir, `${slug}.md`);
  const prompt = cleanText(input.prompt || `„${correct}” sau „${wrong}”?`);
  const data = {
    category: cleanText(input.category || 'Morfologie'),
    prompt,
    question_title: cleanText(input.question_title || prompt),
    wrong,
    correct,
    short_rule: correct,
    choices: [correct, wrong],
    correct_choice: correct,
    examples: [...new Set((input.examples ?? []).map(cleanText).filter(Boolean))],
    ...(input.tags?.length ? { tags: input.tags } : {}),
    status: 'pending-review',
    created_at: new Date().toISOString(),
  };
  validateDraft({ data, content: rule }, slug);
  const publishedPath = path.join(liveDir, `${slug}.md`);
  if (fs.existsSync(publishedPath)) {
    if (skipExisting) return null;
    throw new Error(`Dilema ${slug} este deja publicată.`);
  }
  fs.mkdirSync(pendingDir, { recursive: true });
  try {
    fs.writeFileSync(filePath, matter.stringify(rule, data), { encoding: 'utf8', flag: 'wx' });
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    if (skipExisting) return null;
    throw new Error(`Draftul ${slug} există deja.`);
  }
  return filePath;
}

const pairKey = ({ correct, wrong }) => JSON.stringify([normalizeForm(correct ?? ''), normalizeForm(wrong ?? '')]);

export function comparePairs(targets, cards) {
  const published = new Map(cards.map(card => [pairKey(card.data), card.id]));
  const covered = [];
  const missing = [];
  for (const target of targets) {
    const liveId = published.get(pairKey(target));
    if (liveId) covered.push({ ...target, liveId });
    else missing.push(target);
  }
  return { covered, missing };
}
