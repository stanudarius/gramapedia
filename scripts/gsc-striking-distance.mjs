import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { parse } from 'csv-parse/sync';

import { isIsoDate, isoDate, localDate, reportsDir, runCli, writeAtomic } from './cli-utils.mjs';

const property = 'sc-domain:gramapedia.ro';
const scope = 'https://www.googleapis.com/auth/webmasters.readonly';

const demoRows = [
  { query: "un artificiu sau o artificie", page: "/dileme/artificiu/", clicks: 140, impressions: 3200, position: 7.2, ctr: 4.3 },
  { query: "pe care sau care regula", page: "/dileme/pe-care/", clicks: 290, impressions: 8500, position: 8.4, ctr: 3.4 },
  { query: "am decat sau am doar doua minute", page: "/dileme/decat-doar/", clicks: 85, impressions: 1900, position: 9.1, ctr: 4.5 },
  { query: "cum se scrie intr-adevar", page: "/dileme/intr-adevar/", clicks: 160, impressions: 4100, position: 6.8, ctr: 3.9 },
  { query: "sa fii sau sa fi atent", page: "/dileme/sa-fii/", clicks: 310, impressions: 7200, position: 7.5, ctr: 4.3 },
  { query: "la maxim sau la maximum", page: "/dileme/maximum/", clicks: 65, impressions: 1400, position: 11.2, ctr: 4.6 },
  { query: "servici sau serviciu forma corecta", page: "/dileme/serviciu/", clicks: 95, impressions: 2100, position: 8.9, ctr: 4.5 },
  { query: "virgula inainte de dar", page: "/dileme/virgula-dar/", clicks: 120, impressions: 2800, position: 10.4, ctr: 4.2 },
  { query: "virgula la vocativ maria", page: "/dileme/vocativ/", clicks: 50, impressions: 1100, position: 12.1, ctr: 4.5 },
  { query: "fata al carei sau a carui frate", page: "/dileme/al-carui/", clicks: 75, impressions: 1650, position: 9.8, ctr: 4.5 },
  { query: "cincizeci si una de universitati", page: "/dileme/cincizeci-si-una/", clicks: 40, impressions: 950, position: 13.5, ctr: 4.2 }
];

const cell = (value) => String(value).replaceAll('|', '\\|').replace(/\s+/g, ' ').trim();

const normalizeHeader = header => header.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('_', ' ');

function metric(value, name, rowNumber, grouped = false) {
  const raw = String(value ?? '').trim().replace(/\s/g, '').replace(/%$/, '');
  const normalized = grouped && /^\d{1,3}(?:[,.]\d{3})+$/.test(raw) ? raw.replace(/[,.]/g, '') : raw.replace(',', '.');
  const number = Number(normalized);
  if (!normalized || !Number.isFinite(number) || number < 0) throw new Error(`Rândul ${rowNumber}: valoare invalidă pentru ${name}.`);
  return number;
}

function exportRows(rows) {
  if (!Array.isArray(rows)) throw new Error('Exportul JSON trebuie să conțină o listă de rânduri.');
  return rows.map((row, index) => {
    const rowNumber = index + 1;
    if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error(`Rândul ${rowNumber}: format invalid.`);
    const values = Object.fromEntries(Object.entries(row).map(([key, value]) => [normalizeHeader(key), value]));
    const pick = (...keys) => keys.map(key => values[key]).find(value => value !== undefined && value !== '');
    const query = pick('query', 'queries', 'top queries', 'interogare', 'interogari', 'interogari de top');
    const page = pick('page', 'pages', 'top pages', 'pagina', 'pagini', 'pagini de top');
    if (typeof query !== 'string' && typeof page !== 'string') throw new Error(`Rândul ${rowNumber}: lipsește coloana de interogare sau pagină.`);
    const clicks = metric(pick('clicks', 'clicuri'), 'clicuri', rowNumber, true);
    const impressions = metric(pick('impressions', 'afisari'), 'impresii', rowNumber, true);
    const position = metric(pick('position', 'pozitie'), 'poziție', rowNumber);
    const ctrValue = pick('ctr');
    const ctr = ctrValue === undefined ? (impressions ? clicks / impressions * 100 : 0) : metric(ctrValue, 'CTR', rowNumber);
    if (position < 1 || ctr > 100 || clicks > impressions) throw new Error(`Rândul ${rowNumber}: valorile pentru poziție, clicuri și CTR sunt incompatibile.`);
    return { query, page, clicks, impressions, position, ctr };
  });
}

function readExport(file) {
  const extension = path.extname(file).toLowerCase();
  if (extension !== '.json' && extension !== '.csv') throw new Error('Format acceptat: JSON sau CSV.');
  const raw = fs.readFileSync(file, 'utf8');
  if (extension === '.json') return exportRows(JSON.parse(raw));
  const delimiter = raw.split(/\r?\n/, 1)[0].includes(';') ? ';' : ',';
  return exportRows(parse(raw, { columns: true, delimiter, bom: true, skip_empty_lines: true, trim: true }));
}

async function fetchPerformance(startDate, endDate) {
  let token = process.env.GSC_ACCESS_TOKEN;
  if (!token) {
    const { GoogleAuth } = await import('google-auth-library');
    token = await new GoogleAuth({ scopes: [scope] }).getAccessToken();
  }
  if (!token) throw new Error('Lipsește autorizarea Google Search Console.');
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(property)}/searchAnalytics/query`;
  const rows = [];
  const rowLimit = 25000;
  for (let startRow = 0; ; startRow += rowLimit) {
    const response = await fetch(endpoint, {
      method: 'POST',
      signal: AbortSignal.timeout(30000),
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ startDate, endDate, dimensions: ['query', 'page'], type: 'web', rowLimit, startRow }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(`Search Console HTTP ${response.status}: ${error.error?.message || response.statusText}`);
    }
    const { rows: batch = [] } = await response.json();
    for (const { keys: [query, page], clicks, impressions, position, ctr } of batch) {
      rows.push({ query, page, clicks, impressions, position, ctr: ctr * 100 });
    }
    if (batch.length < rowLimit) return rows;
  }
}

export async function runGscReport() {
  const { values } = parseArgs({ options: {
    help: { type: 'boolean' }, live: { type: 'boolean' }, data: { type: 'string' },
    start: { type: 'string' }, end: { type: 'string' },
  } });
  if (values.help) return console.log('npm run seo:report -- [--live [--start YYYY-MM-DD --end YYYY-MM-DD] | --data <fișier>]');
  if ((values.data !== undefined && values.live) || ((values.start !== undefined || values.end !== undefined) && !values.live)) {
    throw new Error('Utilizare: --live [--start YYYY-MM-DD --end YYYY-MM-DD] sau --data <fișier>.');
  }

  let rows;
  let source;
  if (values.live) {
    const pacificDate = localDate('America/Los_Angeles');
    const day = 86400000;
    const end = values.end ?? isoDate(Date.parse(pacificDate) - 3 * day);
    if (!isIsoDate(end)) throw new Error('Data finală nu este validă.');
    const start = values.start ?? isoDate(Date.parse(end) - 27 * day);
    if (!isIsoDate(start) || start > end) throw new Error('Intervalul de raportare nu este valid.');
    rows = await fetchPerformance(start, end);
    source = `Google Search Console · ${property} · ${start} – ${end}`;
  } else if (values.data !== undefined) {
    rows = readExport(values.data);
    source = `Export · ${path.basename(values.data)}`;
  } else {
    rows = demoRows;
    source = 'Demonstrație cu date simulate';
  }
  console.log(source);

  const strikingDistance = rows.filter(row => row.position >= 6 && row.position <= 15)
    .sort((a, b) => b.impressions - a.impressions);
  const lines = [
    '# Raport Search Console · pozițiile 6–15', '', `Sursă: ${cell(source)}`, '',
    `Data generării: ${localDate('Europe/Bucharest')}`, '',
    '| Interogare | Pagină | Impresii | Clicuri | Poziție medie | CTR |',
    '| --- | --- | ---: | ---: | ---: | ---: |',
  ];
  for (const item of strikingDistance) {
    const url = item.page && URL.canParse(item.page, 'https://gramapedia.ro') ? new URL(item.page, 'https://gramapedia.ro') : null;
    const page = url?.hostname === 'gramapedia.ro' && ['https:', 'http:'].includes(url.protocol)
      ? `[${cell(url.pathname)}](<${url.href}>)`
      : cell(item.page || '—');
    lines.push(`| ${cell(item.query || '—')} | ${page} | ${item.impressions} | ${item.clicks} | ${item.position.toFixed(1)} | ${item.ctr.toFixed(2)}% |`);
  }
  if (!strikingDistance.length) lines.push('', 'Niciun rând în intervalul selectat.');
  const demo = !values.live && values.data === undefined;
  const reportFile = path.join(reportsDir, demo ? 'striking-distance-demo.md' : 'striking-distance-report.md');
  writeAtomic(reportFile, `${lines.join('\n')}\n`);
  console.log(`Rânduri în interval: ${strikingDistance.length}. Raport: ${path.relative(process.cwd(), reportFile)}.`);
}

runCli(import.meta.url, runGscReport);
