import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { comparePairs } from '../../scripts/dilemma-data.mjs';
import { extractGuidePairs } from '../../scripts/fetch-diff-dexonline.mjs';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'gramapedia-cli-'));
const scripts = fileURLToPath(new URL('../../scripts', import.meta.url));
const file = name => path.join(root, name);
const read = name => fs.readFileSync(file(name), 'utf8');
const exists = name => fs.existsSync(file(name));
const run = (name, args, expected = 0) => {
  const result = spawnSync(process.execPath, [path.join(scripts, `${name}.mjs`), ...args], { cwd: root, encoding: 'utf8', timeout: 10000 });
  assert.equal(result.status, expected, `${name}: ${result.stderr || result.error || result.stdout}`);
  return result.stdout + result.stderr;
};
const draft = slug => ['--slug', slug, '--category', 'Ortografie', '--correct', 'într-adevăr', '--wrong', 'întradevăr', '--rule', 'Locuțiunea se scrie cu cratimă.'];
const approve = slug => ['--slug', slug, '--reviewer', 'Recenzor de test'];
const published = 'content/dilemmas/intr-adevar.md';
const pending = 'content/pending-review/intr-adevar.md';
const index = 'content/dilemmas-index.json';

after(() => fs.rmSync(root, { recursive: true, force: true }));

test('a draft is published only after approval', () => {
  run('add-dilemma', draft('intr-adevar'));
  assert.equal(exists(published), false);
  const originalDraft = read(pending);
  assert.match(run('list-pending', []), /intr-adevar/);
  assert.match(run('add-dilemma', draft('intr-adevar'), 1), /există deja/);
  assert.match(run('add-dilemma', draft('../intr-adevar'), 1), /Slug invalid/);
  assert.equal(read(pending), originalDraft);
  run('approve-dilemma', approve('intr-adevar'));
  assert.equal(exists(pending), false);
  const publishedContent = read(published);
  assert.match(publishedContent, /status: published/);
  assert.match(publishedContent, /reviewed_by: Recenzor de test/);
  assert.equal(JSON.parse(read(index))[0].id, 'intr-adevar');
  const originalIndex = fs.statSync(file(index)).mtimeMs;
  run('migrate-dilemmas', []);
  run('migrate-dilemmas', ['--check']);
  assert.equal(fs.statSync(file(index)).mtimeMs, originalIndex);
  assert.equal(read(published), publishedContent, 'Index regeneration must leave the Markdown intact');

  fs.writeFileSync(file(pending), originalDraft);
  assert.match(run('approve-dilemma', approve('intr-adevar'), 1), /deja publicată/);
  assert.equal(read(published), publishedContent);
  assert.equal(read(pending), originalDraft);
});

test('a failed approval leaves the draft where it was', () => {
  run('add-dilemma', draft('rollback-draft'));
  fs.writeFileSync(file('content/dilemmas/invalid.md'), '---\nchoices: invalid\n---\nRegulă');
  run('approve-dilemma', approve('rollback-draft'), 1);
  assert.equal(exists('content/pending-review/rollback-draft.md'), true);
  assert.equal(exists('content/dilemmas/rollback-draft.md'), false);
  fs.unlinkSync(file('content/dilemmas/invalid.md'));
});

test('the exam review changes cards only when asked', () => {
  const publishedContent = read(published);
  run('exam-season-review', []);
  assert.equal(read(published), publishedContent, 'A plain review is read-only for published content');
  assert.match(run('exam-season-review', ['--tag-cards', '--exam-date', '2027-06-15']), /Dileme etichetate: 1/);
  const tagged = read(published);
  assert.match(tagged, /- evaluare-nationala/);
  assert.doesNotMatch(tagged, /- bacalaureat/);
  assert.match(run('exam-season-review', ['--tag-cards']), /Dileme etichetate: 0/);
  assert.equal(read(published), tagged);
});

test('comparisons with other guides write only reports', () => {
  const publishedContent = read(published);
  run('analyze-competitive-gap', []);
  run('fetch-diff-dexonline', ['--offline']);
  assert.equal(exists('reports/competitive-gap.json'), true);
  assert.equal(read(published), publishedContent);
  const pairs = extractGuidePairs(
    '<table><tr><th>Greșit</th><th>Corect</th></tr>' +
    '<tr><td>intradevar</td><td><b>într-adevăr</b></td></tr>' +
    '<tr><td>linii<br>multiple</td><td>altceva</td></tr></table>'
  );
  assert.deepEqual(pairs, [{ wrong: 'intradevar', correct: 'într-adevăr' }]);
  assert.deepEqual(comparePairs(pairs, [{ id: 'different', data: { wrong: 'întradevăr', correct: 'într-adevăr' } }]).missing, pairs);
});

test('a search report is replaced only by valid data', () => {
  fs.writeFileSync(file('export.csv'), 'Interogare;Clicuri;Afișări;Poziție;CTR\nexemplu;5;150;7,2;3,33%\n');
  run('gsc-striking-distance', ['--data', 'export.csv']);
  const report = 'reports/striking-distance-report.md';
  assert.match(read(report), /\| exemplu \| — \| 150 \| 5 \| 7\.2 \| 3\.33% \|/);
  const realReport = read(report);
  run('gsc-striking-distance', []);
  assert.equal(read(report), realReport, 'Demo report must not replace a real import');
  assert.match(read('reports/striking-distance-demo.md'), /date simulate/);
  fs.writeFileSync(file('bad.json'), JSON.stringify([{ page: '/', clicks: 1, impressions: 42, position: 'n/a' }]));
  assert.match(run('gsc-striking-distance', ['--data', 'bad.json'], 1), /Rândul 1/);
  assert.equal(read(report), realReport);
});
