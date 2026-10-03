import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { liveDir, readCards } from './dilemma-data.mjs';
import { runCli, writeIfChanged } from './cli-utils.mjs';

const indexFile = path.resolve('content/dilemmas-index.json');

export function runMigration({ check = false } = {}) {
  const cards = readCards(liveDir);
  if (!cards.length) throw new Error('Nu există dileme publicate pentru index.');
  const ids = new Set(cards.map(card => card.id));
  const records = cards.map(({ id, data, content, raw }) => {
    if (/[şţŞŢ\uFFFD]/u.test(raw)) throw new Error(`${id}: diacritice sau codificare nevalide.`);
    const correct = data.correct || data.correct_choice || data.short_rule || '';
    const wrong = data.wrong || data.choices?.find(choice => choice !== correct) || '';
    return {
      id, category: data.category || 'Morfologie', wrong, correct, question_title: data.question_title || data.prompt || '',
      prompt: data.prompt || '', rule: content, short_rule: data.short_rule || correct,
      examples: data.examples || [], choices: data.choices || [correct, wrong].filter(Boolean),
      correct_choice: data.correct_choice || correct,
      related_ids: [...new Set(data.related_ids || [])].filter(related => related !== id && ids.has(related)),
    };
  });
  const index = `${JSON.stringify(records, null, 2)}\n`;
  if (check) {
    if (!fs.existsSync(indexFile) || fs.readFileSync(indexFile, 'utf8') !== index) {
      throw new Error('Indexul dilemelor nu este actualizat. Rulează npm run data:migrate.');
    }
    console.log(`Index verificat: ${records.length} dileme.`);
  } else {
    const updated = writeIfChanged(indexFile, index);
    console.log(`${updated ? 'Index actualizat' : 'Index deja actualizat'}: ${records.length} dileme.`);
  }
}

runCli(import.meta.url, () => {
  const { values } = parseArgs({ options: { help: { type: 'boolean' }, check: { type: 'boolean' } } });
  if (values.help) return console.log('npm run data:migrate -- [--check] · Regenerare index JSON din fișierele Markdown.');
  runMigration(values);
});
