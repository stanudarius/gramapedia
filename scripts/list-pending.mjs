import { parseArgs } from 'node:util';
import { pendingDir, readCards } from './dilemma-data.mjs';
import { runCli } from './cli-utils.mjs';

runCli(import.meta.url, () => {
  const { values } = parseArgs({ options: { help: { type: 'boolean' } } });
  if (values.help) return console.log('npm run dilemma:pending');
  const drafts = readCards(pendingDir, { optional: true });
  if (!drafts.length) return console.log('Nu există propuneri în așteptare.');
  console.log(`Dileme care așteaptă aprobarea: ${drafts.length}`);
  for (const { id, data } of drafts) {
    console.log(`- ${id} [${data.category}]: ${data.question_title || data.prompt}`);
  }
  console.log('Aprobare locală: npm run dilemma:approve -- --slug <slug> --reviewer <nume>');
});
