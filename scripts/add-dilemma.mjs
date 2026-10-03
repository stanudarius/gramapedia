import path from 'node:path';
import { parseArgs } from 'node:util';
import { createDraft } from './dilemma-data.mjs';
import { runCli } from './cli-utils.mjs';

const usage = 'npm run dilemma:add -- --correct <formă> --wrong <formă> --rule <regulă> [--category <categorie>] [--prompt <enunț>] [--question-title <titlu>] [--examples "Exemplu 1|Exemplu 2"] [--slug <slug>]';

export function addDilemma() {
  const { values } = parseArgs({ options: {
    help: { type: 'boolean' }, category: { type: 'string' }, correct: { type: 'string' },
    wrong: { type: 'string' }, rule: { type: 'string' }, prompt: { type: 'string' },
    'question-title': { type: 'string' }, examples: { type: 'string' }, slug: { type: 'string' },
  } });
  if (values.help) return console.log(usage);
  if (!values.correct || !values.wrong || !values.rule) throw new Error(`Utilizare: ${usage}`);
  const file = createDraft({ ...values, question_title: values['question-title'], examples: values.examples?.split('|') });
  console.log(`Draft creat: ${path.relative(process.cwd(), file)}`);
}

runCli(import.meta.url, addDilemma);
