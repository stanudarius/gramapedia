import path from 'node:path';
import { parseArgs } from 'node:util';
import { COMPETITIVE_TARGET_LIST, draftMissingTargets } from './analyze-competitive-gap.mjs';
import { comparePairs, liveDir, readCards } from './dilemma-data.mjs';
import { localDate, reportsDir, runCli, writeAtomic } from './cli-utils.mjs';

const guideUrl = 'https://dexonline.ro/articol/Ghid_de_exprimare_corect%C4%83';
const entities = { amp: '&', quot: '"', apos: "'", nbsp: ' ', laquo: '«', raquo: '»', ndash: '–', mdash: '—' };
const htmlText = html => html.replace(/<[^>]+>/g, '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
  if (!entity.startsWith('#')) return entities[entity] ?? match;
  const code = entity[1]?.toLowerCase() === 'x' ? Number.parseInt(entity.slice(2), 16) : Number(entity.slice(1));
  return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match;
}).replace(/\s+/g, ' ').trim();

export function extractGuidePairs(html) {
  const pairs = new Map();
  for (const [, table] of html.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/gi)) {
    const rows = [...table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];
    const headers = [...(rows[0]?.[1] ?? '').matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map(match => htmlText(match[1]));
    if (headers[0] !== 'Greșit' || headers[1] !== 'Corect') continue;
    for (const [, row] of rows.slice(1)) {
      const [wrongCell, correctCell] = [...row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(match => match[1]);
      if (!wrongCell || !correctCell || /<(?:br|p|li|ul|ol)\b/i.test(wrongCell + correctCell)) continue;
      const wrong = htmlText(wrongCell);
      const correct = htmlText(correctCell);
      if (!wrong || !correct || wrong === correct) continue;
      pairs.set(JSON.stringify([wrong, correct]), { wrong, correct });
    }
  }
  return [...pairs.values()];
}

async function fetchGuide() {
  const response = await fetch(guideUrl, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`Dexonline HTTP ${response.status}`);
  const pairs = extractGuidePairs(await response.text());
  if (!pairs.length) throw new Error('Tabelele cu perechi simple nu au fost găsite în ghid.');
  return pairs;
}

export async function runDexonlineDiff() {
  const { values } = parseArgs({ options: { help: { type: 'boolean' }, offline: { type: 'boolean' }, 'draft-new': { type: 'boolean' } } });
  if (values.help) return console.log('npm run data:diff -- [--offline] [--draft-new]');
  const cards = readCards(liveDir);
  const pairs = values.offline ? COMPETITIVE_TARGET_LIST : await fetchGuide();
  const { covered, missing } = comparePairs(pairs, cards);
  const source = values.offline ? 'Listă de propuneri din depozit' : `[Ghidul dexonline](${guideUrl}), perechi simple`;
  const report = [
    '# Comparație cu baza de dileme', '', `Data: ${localDate('Europe/Bucharest')}`, `Sursă: ${source}`, '',
    `Perechi analizate: ${pairs.length}. Acoperite: ${covered.length}. Fără o pereche identică: ${missing.length}.`, '',
    ...missing.map(({ correct, wrong }) => `- «${correct}» / «${wrong}»`), '',
  ].join('\n');
  const reportFile = path.join(reportsDir, 'dexonline-diff-report.md');
  writeAtomic(reportFile, report);
  console.log(`Raport: ${path.relative(process.cwd(), reportFile)}`);
  if (values['draft-new']) {
    const { missing: candidates } = comparePairs(COMPETITIVE_TARGET_LIST, cards);
    console.log(`Drafturi create din lista de propuneri cu explicații: ${draftMissingTargets(candidates)}.`);
  }
}

runCli(import.meta.url, runDexonlineDiff);
