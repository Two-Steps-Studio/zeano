// Quality gate for the built site (dist/). Run after `astro build`:  node scripts/check-site.mjs
// Fails (exit 1) on: broken internal links/images/anchors, missing SEO basics, images without alt,
// em dashes, the old project name in visible text, missing language counterparts.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
if (!existsSync(DIST)) { console.error('dist/ not found - run `npm run build` first'); process.exit(1); }

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const urlOf = (f) => '/' + relative(DIST, f).split(sep).join('/').replace(/index\.html$/, '').replace(/\.html$/, '');
const exists = (path) => {
  const clean = decodeURI(path.split('#')[0].split('?')[0]);
  const p = join(DIST, clean);
  return existsSync(p) && statSync(p).isFile() || existsSync(join(p, 'index.html')) || existsSync(p + '.html');
};
const pageFile = (path) => {
  const clean = decodeURI(path.split('#')[0].split('?')[0]);
  for (const c of [join(DIST, clean, 'index.html'), join(DIST, clean + '.html'), join(DIST, clean)]) if (existsSync(c) && statSync(c).isFile() && c.endsWith('.html')) return c;
  return null;
};

const errors = [];
const warn = [];
const ids = new Map(); // file -> Set(ids)
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file);
};
const visibleText = (html) =>
  html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');

for (const file of htmlFiles) {
  const url = urlOf(file);
  const html = readFileSync(file, 'utf8');
  const is404 = url === '/404';
  const isGuide = url.startsWith('/marka');
  const err = (m) => errors.push(`${url}: ${m}`);

  // SEO basics
  if (!/<html[^>]+lang="(pl|en)"/.test(html)) err('missing <html lang>');
  if (!/<title>[^<]{10,}<\/title>/.test(html)) err('missing or too short <title>');
  const desc = html.match(/<meta name="description" content="([^"]*)"/);
  if (!desc) err('missing meta description');
  else if (desc[1].length < 50 || desc[1].length > 180) warn.push(`${url}: meta description length ${desc[1].length} (aim for 50-180)`);
  if (!is404 && !/<link rel="canonical" href="https:\/\/[^"]+"/.test(html)) err('missing canonical');
  if (!is404 && !isGuide && !/hreflang="pl"/.test(html)) err('missing hreflang alternates');
  if (!/<meta property="og:image" content="https:\/\//.test(html)) err('missing og:image');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`expected one <h1>, found ${h1}`);

  // images need alt (empty alt is fine for decorative)
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt(=|[\s>])/.test(m[0])) err(`<img> without alt: ${m[0].slice(0, 80)}`);

  // text rules
  const text = visibleText(html);
  if (text.includes('—')) err('em dash (—) in text - use a hyphen (-)');
  if (/\bLUMI\b/i.test(text)) err('old project name "LUMI" in visible text');

  // internal links, assets and anchors
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const ref = m[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(ref)) continue;
    if (ref.startsWith('#')) {
      if (ref.length > 1 && ref !== '#top' && !idsOf(file).has(ref.slice(1))) err(`anchor ${ref} not found on page`);
      continue;
    }
    if (!ref.startsWith('/')) continue;
    if (!exists(ref)) { err(`broken link/asset ${ref}`); continue; }
    const hash = ref.split('#')[1];
    if (hash) {
      const target = pageFile(ref);
      if (target && hash !== 'top' && !idsOf(target).has(hash)) err(`anchor #${hash} not found on ${ref.split('#')[0]}`);
    }
  }
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    for (const part of m[1].split(',')) { const u = part.trim().split(/\s+/)[0]; if (u.startsWith('/') && !exists(u)) err(`broken srcset ${u}`); }
  }
}

// every Polish page in the sitemap has an English counterpart and vice versa
const sitemap = existsSync(join(DIST, 'sitemap.xml')) ? readFileSync(join(DIST, 'sitemap.xml'), 'utf8') : '';
if (!sitemap) errors.push('sitemap.xml missing');
for (const m of sitemap.matchAll(/hreflang="(?:pl|en)" href="https:\/\/[^/]+([^"]*)"/g)) if (!exists(m[1] || '/')) errors.push(`sitemap alternate points to missing page ${m[1]}`);

// agent docs (integrations/agent-docs.mjs): llms.txt and a Markdown twin of every public page
const llms = existsSync(join(DIST, 'llms.txt')) ? readFileSync(join(DIST, 'llms.txt'), 'utf8') : '';
if (!llms.startsWith('# ') || llms.length < 500) errors.push('llms.txt missing or too short');
if (llms.length > 30000) warn.push(`llms.txt is ${llms.length} chars (keep under 30000)`);
for (const file of htmlFiles) {
  const url = urlOf(file);
  if (url === '/404' || url.startsWith('/marka')) continue;
  const md = url === '/' ? 'index.md' : `${url.replace(/^\/|\/$/g, '')}.md`;
  const p = join(DIST, md);
  if (!existsSync(p)) errors.push(`${url}: markdown twin /${md} missing`);
  else {
    const doc = readFileSync(p, 'utf8');
    const fm = doc.match(/^---\n([\s\S]*?)\n---\n\n/);
    if (!fm || !/^title: /m.test(fm[1]) || !/^canonical: "https:\/\//m.test(fm[1])) errors.push(`/${md}: missing frontmatter with title and canonical`);
    if (!doc.slice(fm ? fm[0].length : 0).startsWith('# ')) errors.push(`/${md}: must start with a top-level heading after the frontmatter`);
  }
}
if (!existsSync(join(DIST, 'pricing.md'))) errors.push('pricing.md missing');

const pages = htmlFiles.length;
if (warn.length) console.log(`\n${warn.length} warning(s):\n  ` + warn.join('\n  '));
if (errors.length) {
  console.error(`\n${errors.length} problem(s) in ${pages} pages:\n  ` + [...new Set(errors)].join('\n  '));
  process.exit(1);
}
console.log(`\nSite check OK - ${pages} pages, ${files.length} files.`);
