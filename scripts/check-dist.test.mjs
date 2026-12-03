// Tests for scripts/check-dist.mjs. Run: node --test scripts/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkHtml, cssUrls, expectedFor, pageJsBytes, SITE } from './check-dist.mjs';

const page = (extra = '', { lang = 'it', canonical = `${SITE}/it/` } = {}) => `<html lang="${lang}"><head><title>T</title>
<meta http-equiv="content-security-policy" content="default-src 'self'; script-src 'self'">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${SITE}/">
<link rel="alternate" hreflang="it" href="${SITE}/it/">
<link rel="alternate" hreflang="pt-BR" href="${SITE}/pt/">
<link rel="alternate" hreflang="es" href="${SITE}/es/">
<link rel="alternate" hreflang="x-default" href="${SITE}/">
<meta property="og:title" content="T"><meta property="og:url" content="${canonical}"><meta property="og:locale" content="it_IT">
<link rel="stylesheet" href="/_astro/a.css">${extra}</head><body><a href="https://github.com/x">GitHub</a></body></html>`;
const has = (problems, word) => problems.some((p) => p.includes(word));

test('check-dist: expected URL and lang come from the file path', () => {
  assert.deepEqual(expectedFor('index.html'), { url: `${SITE}/`, lang: 'en' });
  assert.deepEqual(expectedFor('pt/index.html'), { url: `${SITE}/pt/`, lang: 'pt-BR' });
  assert.deepEqual(expectedFor('projects/x/index.html'), { url: `${SITE}/projects/x/`, lang: 'en' });
});
test('check-dist: a complete page passes (outbound <a> links are allowed)', () => {
  assert.deepEqual(checkHtml(page(), 'it/index.html'), []);
});
test('check-dist: wrong lang, relative or foreign canonical, missing hreflang/OG/CSP fail', () => {
  assert.ok(has(checkHtml(page('', { lang: 'pt-BR' }), 'it/index.html'), 'lang'));
  assert.ok(has(checkHtml(page('', { canonical: '/it/' }), 'it/index.html'), 'canonical'));
  assert.ok(has(checkHtml(page('', { canonical: `${SITE}/` }), 'it/index.html'), 'canonical'));
  assert.ok(has(checkHtml(page().replace(/<link[^>]*hreflang="es"[^>]*>/, ''), 'it/index.html'), 'hreflang'));
  assert.ok(has(checkHtml(page().replace(/<meta property="og:locale"[^>]*>/, ''), 'it/index.html'), 'og:locale'));
  assert.ok(has(checkHtml(page().replace("default-src 'self'; ", ''), 'it/index.html'), 'default-src'));
  assert.ok(has(checkHtml(page().replace(/<meta http-equiv[^>]*>/, ''), 'it/index.html'), 'CSP'));
});
test('check-dist: third-party loads fail in every form', () => {
  for (const extra of [
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css">',
    "<script src='https://cdn.example.com/x.js'></script>",
    '<img src="//cdn.example.com/a.png" alt="">',
    '<img src="/a.png" srcset="/a.png 1x, https://x.com/b.png 2x" alt="">',
    '<embed src="https://x.com/a.swf">',
    '<object data="https://x.com/a"></object>',
    '<video poster="https://x.com/p.jpg"></video>',
    '<style>a{background:url(https://x.com/a.png)}</style>',
    '<style>@import "https://x.com/a.css";</style>',
  ]) assert.ok(has(checkHtml(page(extra), 'it/index.html'), 'third-party'), extra);
});
test('check-dist: cookie/storage APIs and meta refresh fail', () => {
  assert.ok(has(checkHtml(page('<script>localStorage.setItem("t","d")</script>'), 'it/index.html'), 'storage'));
  assert.ok(has(checkHtml(page('<script>document.cookie="a=b"</script>'), 'it/index.html'), 'storage'));
  assert.ok(has(checkHtml(page('<meta http-equiv="refresh" content="0;url=/x">'), 'it/index.html'), 'refresh'));
});
test('check-dist: JS weight counts inline and local scripts, gzipped', () => {
  assert.equal(pageJsBytes('<p>no js</p>', () => null), 0);
  const big = 'x'.repeat(10) + Array.from({ length: 20000 }, (_, i) => `v${i}=${i * 7919 % 10007};`).join('');
  assert.ok(pageJsBytes('<script src="/a.js"></script>', () => big) > 30 * 1024);
});
test('check-dist: css url() and @import are extracted', () => {
  assert.deepEqual(cssUrls('a{b:url("/x.png")} @import "https://y/z.css";'), ['/x.png', 'https://y/z.css']);
});
test('check-dist: 404 page needs no canonical/hreflang/og:url', () => {
  const p = `<html lang="en"><head><title>404</title><meta http-equiv="content-security-policy" content="default-src 'self'">
<meta property="og:title" content="x"><meta property="og:locale" content="en_US"></head></html>`;
  assert.deepEqual(checkHtml(p, '404.html'), []);
});
