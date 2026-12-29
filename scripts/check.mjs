import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { Script } from 'node:vm';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const css = await readFile(resolve(root, 'styles.css'), 'utf8');
const js = await readFile(resolve(root, 'app.js'), 'utf8');
const issues = [];
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) issues.push(`Duplicate IDs: ${duplicates.join(', ')}`);
for (const [, target] of html.matchAll(/(?:href|src)="#([^"]+)"/g)) if (!ids.includes(target)) issues.push(`Missing anchor: ${target}`);
for (const [, local] of html.matchAll(/(?:href|src)="([^"#:]+\.(?:css|js|svg|png|html))"/g)) {
  if (!local.startsWith('http')) await access(resolve(root, local)).catch(() => issues.push(`Missing asset: ${local}`));
}
for (const [, attrs] of html.matchAll(/<a\b([^>]*\btarget="_blank"[^>]*)>/g)) if (!attrs.includes('noopener')) issues.push('External link missing noopener');
const guidePages = [
  'facebook-post-scraper/export-facebook-group-posts-to-csv.html',
  'facebook-post-scraper/local-chrome-extension-vs-cloud-facebook-scrapers.html',
  'facebook-post-scraper/scrape-facebook-posts-any-language-utf8-excel.html',
];
for (const guide of guidePages) {
  const guideHtml = await readFile(resolve(root, guide), 'utf8').catch(() => {
    issues.push(`Missing guide page: ${guide}`);
    return '';
  });
  for (const [, attrs] of guideHtml.matchAll(/<a\b([^>]*\btarget="_blank"[^>]*)>/g)) {
    if (!attrs.includes('noopener')) issues.push(`External link missing noopener in ${guide}`);
  }
}
const extensionIds = [...new Set([...html.matchAll(/chromewebstore\.google\.com\/detail\/[^/]+\/([a-z]{32})/g)].map(match => match[1]))];
if (extensionIds.length !== 5) issues.push(`Expected five distinct published extensions, got ${extensionIds.length}`);
const actors = [...html.matchAll(/apify\.com\/aster_data\/([a-z0-9-]+)/g)].map(match => match[1]);
if (actors.length !== 6 || new Set(actors).size !== 6) issues.push(`Expected six distinct Apify Actors, got ${actors.join(', ')}`);
if (!css.includes('prefers-reduced-motion')) issues.push('Reduced motion styles missing');
new Script(js, { filename: 'app.js' });
if (issues.length) throw new Error(issues.join('\n'));
console.log('Verified: eleven published projects, internal anchors, local assets, external link safety, reduced motion, and JavaScript syntax.');
console.log('Static site ready in dist/; no dependencies or compilation required.');
