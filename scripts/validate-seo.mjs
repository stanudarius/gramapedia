// Checks the exported site (`out/`): every page, the links between pages, the sitemap and robots.txt.
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.join(process.cwd(), 'out');
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://gramapedia.ro').replace(/\/+$/, '');
if (!fs.existsSync(outDir)) {
  console.error(`Error: ${outDir} does not exist. Run 'npm run build' first.`);
  process.exit(1);
}

const MAX_TITLE = 80; // „ | Gramapedia” included
const DESCRIPTION = { min: 40, max: 160 };

let checks = 0;
let failures = 0;
function report(name, errors) {
  checks++;
  if (!errors.length) return;
  failures++;
  console.error(`✖ FAIL [${name}]:`);
  errors.forEach((error) => console.error(`    - ${error}`));
}

const decode = (text) => text
  .replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function readPages(directory = outDir) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) return ['_next', '404', '_not-found'].includes(entry.name) ? [] : readPages(file);
    if (entry.name !== 'index.html') return [];
    const html = fs.readFileSync(file, 'utf8');
    const first = (pattern) => decode(html.match(pattern)?.[1] ?? '');
    const meta = (name) => first(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`));
    return [{
      url: `/${path.relative(outDir, directory).split(path.sep).join('/')}/`.replace('//', '/'),
      html,
      title: first(/<title>([^<]*)<\/title>/),
      description: meta('description'),
      canonical: first(/<link rel="canonical" href="([^"]*)"/),
      meta,
      isIndexed: !meta('robots').includes('noindex'),
      links: Array.from(html.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/<a [^>]*href="(\/[^"#?]*)/g), (match) => match[1]),
    }];
  });
}

function getExpectedTypes(url) {
  if (url === '/') return ['WebSite', 'EducationalOrganization'];
  if (/^\/(?:teorie|dileme)\/[^/]+\/$/.test(url)) return ['Article', 'BreadcrumbList'];
  return ['BreadcrumbList'];
}

function getStructuredDataErrors({ url, html }) {
  const scripts = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), (match) => match[1]);
  if (scripts.length !== 1) return [`Expected one JSON-LD script, found ${scripts.length}`];
  let graph;
  try {
    graph = JSON.parse(scripts[0])['@graph'];
  } catch (error) {
    return [`Invalid JSON-LD: ${error.message}`];
  }
  const types = graph.map((node) => node['@type']);
  const expected = getExpectedTypes(url);
  if (types.join() !== expected.join()) return [`Expected ${expected.join(', ')} in JSON-LD, found ${types.join(', ')}`];
  return graph.flatMap((node) => {
    if (node['@type'] === 'Article' && !(node.headline && node.description && node.author?.name)) return ['Incomplete Article'];
    if (node['@type'] === 'BreadcrumbList' && node.itemListElement.at(-1).item !== siteUrl + url) return ['The breadcrumbs end at another page'];
    return [];
  });
}

const pages = readPages();
const pagesByUrl = new Map(pages.map((page) => [page.url, page]));
const indexed = pages.filter((page) => page.isIndexed);
const linked = new Set(pages.flatMap(({ url, links }) => links.filter((link) => link !== url)));

function findDuplicate(page, field) {
  return indexed.find((other) => other !== page && other[field] === page[field]);
}

for (const page of pages) {
  const { url, html, title, description, canonical, meta, isIndexed, links } = page;
  const errors = links
    .filter((link) => link.endsWith('/') ? !pagesByUrl.has(link) : !fs.existsSync(path.join(outDir, link)))
    .map((link) => `Broken link: ${link}`);
  if (!title) errors.push('Missing <title>');
  if ((html.match(/<h1(?=[\s>])/g) ?? []).length !== 1) errors.push('Expected exactly one <h1>');

  if (isIndexed) {
    if (title.length > MAX_TITLE) errors.push(`Title too long (${title.length}): ${title}`);
    if (title.split('Gramapedia').length !== 2) errors.push(`The site name should appear once in the title: ${title}`);
    if (description.length < DESCRIPTION.min || description.length > DESCRIPTION.max) {
      errors.push(`Description of ${description.length} characters: ${description}`);
    }
    for (const field of ['title', 'description']) {
      const duplicate = findDuplicate(page, field);
      if (duplicate) errors.push(`Same ${field} as ${duplicate.url}`);
    }
    if (canonical !== siteUrl + url) errors.push(`Wrong canonical: ${canonical}`);
    if (meta('og:url') !== siteUrl + url) errors.push(`Wrong og:url: ${meta('og:url')}`);
    for (const name of ['og:title', 'og:description', 'og:image', 'twitter:card']) if (!meta(name)) errors.push(`Missing ${name}`);
    if (!linked.has(url)) errors.push('No other page links here');
    errors.push(...getStructuredDataErrors(page));
  }
  report(url, errors);
}

const readText = (name) => fs.existsSync(path.join(outDir, name)) ? fs.readFileSync(path.join(outDir, name), 'utf8') : '';

const sitemap = Array.from(readText('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
const expectedUrls = new Set(indexed.map(({ url }) => siteUrl + url));
report('sitemap.xml', [
  ...(new Set(sitemap).size === sitemap.length ? [] : ['Duplicate addresses']),
  ...sitemap.filter((url) => !expectedUrls.has(url)).map((url) => `Not an indexed page: ${url}`),
  ...[...expectedUrls].filter((url) => !sitemap.includes(url)).map((url) => `Missing page: ${url}`),
]);
report('robots.txt', readText('robots.txt').includes(`Sitemap: ${siteUrl}/sitemap.xml`) ? [] : ['Missing sitemap address']);

if (failures) {
  console.error(`\n✖ SEO validation failed: ${failures} of ${checks} checks.`);
  process.exit(1);
}
console.log(`✔ All ${checks} SEO, sitemap, and structured data checks PASSED!`);
