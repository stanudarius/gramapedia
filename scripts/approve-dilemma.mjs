import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import matter from 'gray-matter';
import { liveDir, pendingDir, readCard, requireSlug, validateDraft } from './dilemma-data.mjs';
import { runMigration } from './migrate-dilemmas.mjs';
import { runCli } from './cli-utils.mjs';

const usage = 'npm run dilemma:approve -- --slug <slug> --reviewer <nume> [--notes <observații>]';

export function approveDilemma() {
  const { values } = parseArgs({ options: {
    help: { type: 'boolean' }, slug: { type: 'string' }, reviewer: { type: 'string' }, notes: { type: 'string' },
  } });
  if (values.help) return console.log(usage);
  if (!values.slug || !values.reviewer?.trim()) throw new Error(`Utilizare: ${usage}`);
  const slug = requireSlug(values.slug);
  const draftPath = path.join(pendingDir, `${slug}.md`);
  if (!fs.existsSync(draftPath)) throw new Error(`Draftul ${slug} nu există.`);
  const draft = readCard(draftPath);
  validateDraft(draft, slug);
  if (/[şţŞŢ\uFFFD]/u.test(draft.raw)) throw new Error('Corectează diacriticele sau codificarea draftului.');

  const targetPath = path.join(liveDir, `${slug}.md`);
  const metadata = {
    ...draft.data, status: 'published', reviewed_by: values.reviewer.trim(), reviewed_at: new Date().toISOString(),
    ...(values.notes?.trim() ? { review_notes: values.notes.trim() } : {}),
  };
  fs.mkdirSync(liveDir, { recursive: true });
  try {
    fs.writeFileSync(targetPath, matter.stringify(draft.content, metadata), { encoding: 'utf8', flag: 'wx' });
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error(`Dilema ${slug} este deja publicată. Draftul rămâne în așteptare.`);
    throw error;
  }
  try {
    runMigration();
  } catch (error) {
    fs.unlinkSync(targetPath);
    throw error;
  }
  fs.unlinkSync(draftPath);
  console.log(`Dilemă aprobată în ${path.relative(process.cwd(), targetPath)}. Va fi inclusă la următorul build.`);
}

runCli(import.meta.url, approveDilemma);
