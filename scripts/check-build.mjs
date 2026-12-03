import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = new URL('../dist/', import.meta.url);
function walk(dir) { return readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(new URL(`${e.name}/`, dir)) : [new URL(e.name, dir)]); }
const html = walk(root).filter(file => file.pathname.endsWith('.html'));
const errors = [];
for (const file of html) {
  const content = readFileSync(file, 'utf8');
  if (!/<html\b[^>]*lang="ja"/.test(content)) errors.push(`${file.pathname}: Japanese language missing`);
  if ([...content.matchAll(/<h1\b/g)].length !== 1) errors.push(`${file.pathname}: expected exactly one h1`);
  if (!/<title>[^<]+<\/title>/.test(content)) errors.push(`${file.pathname}: title missing`);
  if (!/<meta\b[^>]*name="description"[^>]*content="[^"]+"/.test(content)) errors.push(`${file.pathname}: description missing`);
  for (const [, json] of content.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch { errors.push(`${file.pathname}: invalid structured data JSON`); }
  }
  for (const [, href] of content.matchAll(/\bhref="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const target = path.join(fileURLToPath(root), decodeURIComponent(href));
    const found = existsSync(target) && (statSync(target).isFile() || existsSync(path.join(target, 'index.html')));
    if (!found) errors.push(`${file.pathname}: missing ${href}`);
  }
  for (const [, href] of content.matchAll(/\bhref="(\/[^" ]*#[^" ]+)"/g)) {
    const url = new URL(href, 'https://litemoa.n1e.net');
    const target = path.join(fileURLToPath(root), decodeURIComponent(url.pathname), url.pathname.endsWith('/') ? 'index.html' : '');
    if (existsSync(target) && statSync(target).isFile() && !readFileSync(target, 'utf8').includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)) errors.push(`${file.pathname}: missing fragment ${href}`);
  }
}
const search = readFileSync(new URL('search/index.html', root), 'utf8');
for (const term of ['data-search-entry', 'liteplay.n1e.net', 'data-site-search', '参加方法']) if (!search.includes(term)) errors.push(`search index missing ${term}`);
const missing = readFileSync(new URL('404.html', root), 'utf8');
if (!missing.includes('noindex,follow')) errors.push('404 noindex missing');
if (!search.includes('noindex,follow')) errors.push('internal search noindex missing');
const sitemap = readFileSync(new URL('sitemap-0.xml', root), 'utf8');
if (!existsSync(new URL('sitemap-index.xml', root))) errors.push('sitemap index missing');
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const url = new URL(loc);
  if (url.origin !== 'https://litemoa.n1e.net') errors.push(`unexpected sitemap origin: ${loc}`);
  if (['/search/', '/404', '/404.html'].includes(url.pathname)) errors.push(`non-indexable page in sitemap: ${loc}`);
}
if (!existsSync(new URL('ads.txt', root))) errors.push('ads.txt missing');
if (errors.length) { errors.forEach(e => console.error(e)); process.exitCode = 1; }
else console.log(`PASS: ${html.length} Japanese pages, links/anchors, metadata, JSON-LD, sitemap, search and 404 policy`);
