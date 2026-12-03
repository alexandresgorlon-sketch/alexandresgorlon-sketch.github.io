#!/usr/bin/env node
// Checks the production build in dist/ against the hard rules and the SEO/i18n spec. No dependencies.
// Usage: node scripts/check-dist.mjs [distDir]   (exit 1 on any problem)
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { gzipSync } from 'node:zlib';

export const SITE = 'https://alexandresgorlon-sketch.github.io';
export const LOCALE_LANG = { '': 'en', it: 'it', pt: 'pt-BR', es: 'es' }; // URL prefix → <html lang>
export const EXPECTED_PAGES = ['index.html', 'it/index.html', 'pt/index.html', 'es/index.html', '404.html'];
export const JS_BUDGET_GZ = 30 * 1024; // owner decision 2026-12-03: up to ~30 KB JS per page, site works without JS
// What may be published at all (SEC-4): no source maps, dotfiles or stray files.
export const ALLOWED_EXT = new Set(['.html', '.css', '.js', '.xml', '.svg', '.png', '.jpg', '.jpeg', '.webp', '.avif',
  '.ico', '.woff2', '.pdf', '.txt', '.json', '.webmanifest']);

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))
  ?.slice(1).find((v) => v !== undefined);
const isExternal = (url) => /^(https?:)?\/\//i.test(url.trim());
const STORAGE_API = /\b(document\.cookie|localStorage|sessionStorage|indexedDB)\b/;

/** Expected URL and lang for a page file, e.g. "it/index.html" → { url: SITE + "/it/", lang: "it" }. */
export function expectedFor(relPath) {
  const dir = relPath.replace(/(^|\/)index\.html$/, '').replace(/\/$/, '');
  const prefix = dir.split('/')[0];
  return { url: `${SITE}/${dir ? dir + '/' : ''}`, lang: LOCALE_LANG[prefix in LOCALE_LANG ? prefix : ''] };
}

/** Problems for one HTML page. `rel` is its path inside dist; 404.html has no language twins. */
export function checkHtml(html, rel = 'index.html') {
  const problems = [];
  const isNotFound = rel === '404.html';
  const want = expectedFor(rel);
  const htmlLang = attr(html.match(/<html\b[^>]*>/i)?.[0] ?? '', 'lang');
  if (htmlLang !== want.lang) problems.push(`<html lang="${htmlLang}">, expected "${want.lang}"`);
  if (!/<title>[^<]+<\/title>/i.test(html)) problems.push('no <title>');

  const metas = html.match(/<meta\b[^>]*>/gi) ?? [];
  const csp = metas.find((m) => /content-security-policy/i.test(attr(m, 'http-equiv') ?? ''));
  if (!csp) problems.push('no CSP <meta> tag');
  else if (!/default-src 'self'/.test(attr(csp, 'content') ?? '')) problems.push("CSP lacks default-src 'self'");
  if (metas.some((m) => /refresh/i.test(attr(m, 'http-equiv') ?? ''))) problems.push('meta refresh is not allowed');
  const og = (p) => metas.find((m) => attr(m, 'property') === p);
  for (const p of ['og:title', 'og:locale', ...(isNotFound ? [] : ['og:url'])]) if (!og(p)) problems.push(`no ${p}`);

  const links = html.match(/<link\b[^>]*>/gi) ?? [];
  if (!isNotFound) {
    const canonical = links.filter((l) => attr(l, 'rel') === 'canonical').map((l) => attr(l, 'href'));
    if (canonical.length !== 1 || canonical[0] !== want.url) {
      problems.push(`canonical is [${canonical}], expected [${want.url}]`);
    }
    if (attr(og('og:url') ?? '', 'content') !== want.url) problems.push('og:url is not the canonical URL');
    const codes = links.filter((l) => attr(l, 'rel') === 'alternate' && attr(l, 'hreflang'))
      .map((l) => attr(l, 'hreflang')).sort();
    const wantCodes = [...Object.values(LOCALE_LANG), 'x-default'].sort();
    if (codes.join() !== wantCodes.join()) problems.push(`hreflang set is [${codes}], expected [${wantCodes}]`);
  }

  // Resources loaded on page open must come from our own site (privacy rule). Outbound <a> links are fine.
  const urls = [];
  for (const tag of html.match(/<(script|img|iframe|source|video|audio|embed|object|track|input)\b[^>]*>/gi) ?? []) {
    for (const a of ['src', 'data', 'poster']) if (attr(tag, a)) urls.push(attr(tag, a));
    for (const part of (attr(tag, 'srcset') ?? '').split(',')) if (part.trim()) urls.push(part.trim().split(/\s+/)[0]);
  }
  for (const l of links) if (!['canonical', 'alternate'].includes(attr(l, 'rel') ?? '')) urls.push(attr(l, 'href') ?? '');
  urls.push(...cssUrls(html));
  for (const u of urls) if (isExternal(u)) problems.push(`third-party resource: ${u.slice(0, 100)}`);

  if (STORAGE_API.test(inlineScripts(html))) problems.push('cookie/storage API used (no cookies, no storage rule)');
  return problems;
}

/** url(...) and @import targets in CSS text (or in HTML with inline styles). */
export function cssUrls(text) {
  return [...text.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)|@import\s+['"]([^'"]+)['"]/gi)].map((m) => m[1] ?? m[2]);
}
const inlineScripts = (html) => [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join('\n');

/** Gzipped JS weight of a page: inline scripts plus local script files it references. */
export function pageJsBytes(html, readLocal) {
  let js = inlineScripts(html);
  for (const tag of html.match(/<script\b[^>]*>/gi) ?? []) {
    const src = attr(tag, 'src');
    if (src && !isExternal(src)) js += '\n' + (readLocal(src) ?? '');
  }
  return js.trim() ? gzipSync(js).length : 0;
}

function listFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? listFiles(join(dir, e.name)) : [join(dir, e.name)],
  );
}

if (import.meta.main === undefined) {
  console.error('✗ this Node version lacks import.meta.main — need Node >= 22.18 (package.json engines)');
  process.exit(1);
}
if (import.meta.main) {
  const dist = process.argv[2] ?? 'dist';
  const problems = [];
  for (const p of EXPECTED_PAGES) if (!existsSync(join(dist, p))) problems.push(`${p}: missing`);
  const files = existsSync(dist) ? listFiles(dist).map((f) => relative(dist, f).replace(/\\/g, '/')) : [];
  const read = (rel) => readFileSync(join(dist, rel), 'utf8');
  const readLocal = (src) => {
    const rel = src.replace(/^\//, '').split(/[?#]/)[0];
    return existsSync(join(dist, rel)) ? read(rel) : null;
  };
  let pages = 0;
  for (const rel of files) {
    const ext = extname(rel).toLowerCase();
    if (rel.split('/').some((s) => s.startsWith('.')) || !ALLOWED_EXT.has(ext)) {
      problems.push(`${rel}: file type or dotfile not allowed in the published site`);
      continue;
    }
    if (ext === '.html') {
      pages++;
      const html = read(rel);
      for (const msg of checkHtml(html, rel)) problems.push(`${rel}: ${msg}`);
      const js = pageJsBytes(html, readLocal);
      if (js > JS_BUDGET_GZ) problems.push(`${rel}: ${js} B of gzipped JS, budget ${JS_BUDGET_GZ} B`);
    } else if (ext === '.css') {
      for (const u of cssUrls(read(rel))) if (isExternal(u)) problems.push(`${rel}: third-party resource ${u}`);
    } else if (ext === '.js' && STORAGE_API.test(read(rel))) {
      problems.push(`${rel}: cookie/storage API used (no cookies, no storage rule)`);
    }
  }
  for (const p of problems) console.error(`✗ ${p}`);
  console.log(`check-dist: ${files.length} files, ${pages} pages, ${problems.length} problem(s)`);
  process.exit(problems.length ? 1 : 0);
}
