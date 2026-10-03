import fs from 'node:fs';
import path from 'node:path';

const outDir = path.join(process.cwd(), 'out');
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://gramapedia.ro').replace(/\/+$/, '');
if (!fs.existsSync(outDir)) {
  console.error(`Error: ${outDir} does not exist. Run 'npm run build' first.`);
  process.exit(1);
}

console.log('--- Starting Comprehensive SEO and Structured Data Validation ---');

let totalTested = 0;
let failures = 0;

function validatePageHtml(filePath, relativeUrl, pageType = 'dilemma') {
  totalTested++;
  const html = fs.readFileSync(filePath, 'utf8');
  const errors = [];

  // Title check
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  if (!titleMatch) {
    errors.push('Missing <title>');
  } else {
    const title = titleMatch[1];
    if (title.length < 15) errors.push(`Title too short (${title.length} chars): "${title}"`);
    if (title.includes('— Gramapedia — Gramapedia') || title.includes('| Gramapedia — Gramapedia')) {
      errors.push(`Duplicate brand in title: "${title}"`);
    }
  }

  // Meta description check
  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  if (!descMatch) {
    errors.push('Missing <meta name="description">');
  } else {
    const desc = descMatch[1];
    if (desc.length < 25) errors.push(`Meta description too short (${desc.length} chars)`);
  }

  // Canonical check
  const canonMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canonMatch) {
    errors.push('Missing <link rel="canonical">');
  } else {
    const canon = canonMatch[1];
    if (canon !== siteUrl + relativeUrl) errors.push(`Incorrect canonical: "${canon}"`);
    if (!canon.startsWith('https://')) errors.push(`Canonical URL not absolute HTTPS: "${canon}"`);
    if (!canon.endsWith('/')) errors.push(`Canonical URL missing trailing slash: "${canon}"`);
  }

  // OpenGraph checks
  const ogTitleMatch = html.match(/<meta property="og:title" content="([^"]+)"/);
  const ogDescMatch = html.match(/<meta property="og:description" content="([^"]+)"/);
  const ogUrlMatch = html.match(/<meta property="og:url" content="([^"]+)"/);
  if (!ogTitleMatch) errors.push('Missing og:title');
  if (!ogDescMatch) errors.push('Missing og:description');
  if (!ogUrlMatch) {
    errors.push('Missing og:url');
  } else if (ogUrlMatch[1] !== siteUrl + relativeUrl) {
    errors.push(`Incorrect og:url: "${ogUrlMatch[1]}"`);
  }

  // H1 check
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const h1Text = h1Match ? h1Match[1].replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '').trim() : '';
  if (!h1Text) {
    errors.push('Missing or empty <h1> tag');
  } else if ((html.match(/<h1(?=[\s>])/g) ?? []).length !== 1) {
    errors.push('Expected exactly one <h1>');
  }

  // JSON-LD checks
  const jsonLdMatch = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  if (!jsonLdMatch) {
    errors.push('Missing <script type="application/ld+json">');
  } else {
    try {
      const parsed = JSON.parse(jsonLdMatch[1]);
      const graph = parsed['@graph'];
      if (!Array.isArray(graph) || graph.length === 0) {
        errors.push('JSON-LD @graph is missing or empty');
      } else {
        const types = graph.map(item => item['@type']);

        if (pageType === 'home') {
          if (!types.includes('WebSite')) errors.push('Expected WebSite in JSON-LD');
          if (!types.includes('EducationalOrganization')) errors.push('Expected EducationalOrganization in JSON-LD');
        } else if (pageType === 'dilemma') {
          if (!types.includes('Article')) {
            errors.push(`Expected Article in JSON-LD, found: ${types.join(', ')}`);
          }
          if (!types.includes('BreadcrumbList')) {
            errors.push('Expected BreadcrumbList in JSON-LD');
          }

          const articleNode = graph.find(item => item['@type'] === 'Article');
          if (articleNode) {
            if (!articleNode.headline) {
              errors.push('Missing headline in Article');
            }
            if (!articleNode.author) {
              errors.push('Missing author in Article');
            } else if (!articleNode.author.url && !articleNode.author.name) {
              errors.push('Missing url or name in Article.author');
            }
          }
        } else if (pageType === 'hub' || pageType === 'category') {
          if (!types.includes('CollectionPage')) {
            errors.push(`Expected CollectionPage in JSON-LD, found: ${types.join(', ')}`);
          }
          if (!types.includes('BreadcrumbList')) {
            errors.push('Expected BreadcrumbList in JSON-LD');
          }
        } else if (pageType === 'theory') {
          if (!types.includes('Article')) {
            errors.push(`Expected Article in JSON-LD, found: ${types.join(', ')}`);
          }
          if (!types.includes('BreadcrumbList')) {
            errors.push('Expected BreadcrumbList in JSON-LD');
          }
        } else if (pageType === 'question') {
          if (!types.includes('Quiz')) {
            errors.push(`Expected Quiz in JSON-LD, found: ${types.join(', ')}`);
          }
          if (!types.includes('BreadcrumbList')) {
            errors.push('Expected BreadcrumbList in JSON-LD');
          }
          const quizNode = graph.find(item => item['@type'] === 'Quiz');
          if (quizNode && Array.isArray(quizNode.hasPart)) {
            for (const q of quizNode.hasPart) {
              if (q['@type'] === 'Question' && q.acceptedAnswer) {
                if (!q.acceptedAnswer.author) {
                  errors.push('Missing author in Quiz question acceptedAnswer');
                } else if (!q.acceptedAnswer.author.url) {
                  errors.push('Missing url in Quiz question acceptedAnswer.author');
                }
              }
            }
          }
        } else if (pageType === 'verb' || pageType === 'dictionary-word') {
          if (!types.includes('DefinedTerm')) {
            errors.push(`Expected DefinedTerm in JSON-LD, found: ${types.join(', ')}`);
          }
          if (!types.includes('BreadcrumbList')) {
            errors.push('Expected BreadcrumbList in JSON-LD');
          }
        }
      }
    } catch (err) {
      errors.push(`Invalid JSON in application/ld+json: ${err.message}`);
    }
  }

  if (errors.length > 0) {
    failures++;
    console.error(`✖ FAIL [${relativeUrl}]:`);
    errors.forEach(e => console.error(`    - ${e}`));
  }
}

// Check every exported content page, including topic-specific question collections.
const hubTypes = { dileme: 'dilemma', teorie: 'theory', grile: 'question', conjugare: 'verb', dictionar: 'dictionary-word' };
const exportedUrls = new Set();

function validateDirectory(relativeUrl, detailType) {
  const page = path.join(outDir, relativeUrl, 'index.html');
  if (fs.existsSync(page)) {
    const depth = relativeUrl.split('/').filter(Boolean).length;
    const isCollection = depth === 1 || relativeUrl.startsWith('/grile/node/') || relativeUrl.startsWith('/dileme/categorie/');
    validatePageHtml(page, relativeUrl, isCollection ? 'hub' : detailType);
    exportedUrls.add(siteUrl + relativeUrl);
  }
  const directory = path.dirname(page);
  if (!fs.existsSync(directory)) return;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) validateDirectory(`${relativeUrl}${entry.name}/`, detailType);
  }
}

validatePageHtml(path.join(outDir, 'index.html'), '/', 'home');
exportedUrls.add(siteUrl + '/');
for (const [hub, detailType] of Object.entries(hubTypes)) validateDirectory(`/${hub}/`, detailType);

// 9. Validate Sitemap XML
const sitemapFile = path.join(outDir, 'sitemap.xml');
totalTested++;
if (!fs.existsSync(sitemapFile)) {
  failures++;
  console.error('✖ FAIL [sitemap.xml]: Missing sitemap.xml in out directory.');
} else {
  const sitemapXml = fs.readFileSync(sitemapFile, 'utf8');
  const sitemapErrors = [];
  if (!sitemapXml.includes('<?xml version="1.0" encoding="UTF-8"?>')) {
    sitemapErrors.push('Missing XML declaration');
  }
  if (!sitemapXml.includes('<urlset') || !sitemapXml.includes('</urlset>')) {
    sitemapErrors.push('Malformed <urlset> in sitemap');
  }
  const locMatches = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
  const listed = new Set(locMatches);
  if (listed.size !== locMatches.length) sitemapErrors.push('Duplicate URLs in sitemap');
  for (const url of listed) {
    if (!exportedUrls.has(url)) sitemapErrors.push(`Missing exported page for ${url}`);
  }
  for (const url of exportedUrls) {
    if (!listed.has(url)) sitemapErrors.push(`Exported page missing from sitemap: ${url}`);
  }
  for (const [, entry] of sitemapXml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const url = /<loc>([^<]+)<\/loc>/.exec(entry)?.[1];
    const lastmod = /<lastmod>([^<]+)<\/lastmod>/.exec(entry)?.[1];
    if (!url || !lastmod || !Number.isFinite(Date.parse(lastmod))) {
      sitemapErrors.push(`Missing URL or invalid lastmod: ${url ?? '(no loc)'}`);
    }
  }

  // Check required prioritized pages in sitemap
  const requiredPaths = [
    '/', ...Object.keys(hubTypes).map((hub) => `/${hub}/`),
    '/conjugare/fi/', '/teorie/LES-S3-07/', '/grile/GRI-028/',
    '/dileme/virgula-dar/', '/dileme/al-carui/', '/dileme/cincizeci-si-una/',
  ];
  for (const route of requiredPaths) {
    if (!listed.has(siteUrl + route)) sitemapErrors.push(`Prioritized page missing from sitemap: ${route}`);
  }

  if (sitemapErrors.length > 0) {
    failures++;
    console.error('✖ FAIL [sitemap.xml]:');
    sitemapErrors.forEach(e => console.error(`    - ${e}`));
  }
}

// 10. Validate Robots.txt
const robotsFile = path.join(outDir, 'robots.txt');
totalTested++;
if (!fs.existsSync(robotsFile)) {
  failures++;
  console.error('✖ FAIL [robots.txt]: Missing robots.txt in out directory.');
} else {
  const robotsTxt = fs.readFileSync(robotsFile, 'utf8');
  const robotsErrors = [];
  if (!robotsTxt.includes('User-Agent: *')) robotsErrors.push('Missing User-Agent: *');
  if (!robotsTxt.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) {
    robotsErrors.push('Missing or incorrect Sitemap directive');
  }
  if (robotsErrors.length > 0) {
    failures++;
    console.error('✖ FAIL [robots.txt]:');
    robotsErrors.forEach(e => console.error(`    - ${e}`));
  }
}

console.log(`\nValidation Summary:`);
console.log(`  Total checks tested: ${totalTested}`);
console.log(`  Passed: ${totalTested - failures}`);
console.log(`  Failed: ${failures}`);

if (failures > 0) {
  console.error(`\n✖ SEO validation failed with ${failures} errors.`);
  process.exit(1);
} else {
  console.log(`\n✔ All ${totalTested} SEO, sitemap, and structured data checks PASSED!`);
  process.exit(0);
}

