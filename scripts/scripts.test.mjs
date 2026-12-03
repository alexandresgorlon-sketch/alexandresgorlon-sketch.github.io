// Tests for the dependency-free scripts. Run: node --test scripts/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lint } from './commit-msg-lint.mjs';
import { checkFile, RULES } from './check.mjs';

test('commit lint: accepts a valid message with trailer', () => {
  assert.deepEqual(lint('feat(i18n): add language switcher\n\nKeeps the same page.\n\nCo-Authored-By: X <x@y.z>\n'), []);
});
test('commit lint: rejects bad type, long header, missing blank line', () => {
  assert.equal(lint('update stuff').length, 1);
  assert.ok(lint(`fix: ${'a'.repeat(100)}`).some((e) => e.includes('max 100')));
  assert.ok(lint('fix: a\nbody').some((e) => e.includes('blank')));
});
test('commit lint: rejects long body line and Word: line in body', () => {
  assert.ok(lint(`docs: a\n\n${'b'.repeat(121)}`).some((e) => e.includes('max 120')));
  assert.ok(lint('docs: a\n\nNote: this parses as a footer\nmore text').some((e) => e.includes('footer')));
});
test('commit lint: ignores git comments and merge messages', () => {
  assert.deepEqual(lint('chore: a\n# Please enter the commit message'), []);
  assert.deepEqual(lint("Merge branch 'x'"), []);
});

test('check: has 7 rules', () => assert.equal(RULES.length, 7));
const rulesHit = (path, text) => checkFile(path, text).map((h) => h.rule);
test('check: private files', () => {
  assert.deepEqual(rulesHit('.env', ''), ['no-private-files']);
  assert.deepEqual(rulesHit('.env.local', ''), ['no-private-files']);
  assert.deepEqual(rulesHit('.env.example', ''), []);
  assert.deepEqual(rulesHit('.team/board/brief.md', ''), ['no-private-files']);
  assert.deepEqual(rulesHit('docs/private/owner-notes.md', ''), ['no-private-files']);
});
test('check: secrets, forms, third-party hosts, type escapes, focused tests, uploads', () => {
  assert.ok(rulesHit('README.md', `token gho_${'a'.repeat(36)}`).includes('no-secret-strings'));
  assert.ok(rulesHit('src/pages/contact.astro', '<form action="/x">').includes('no-forms'));
  assert.ok(rulesHit('src/layouts/Base.astro', '<link href="https://fonts.googleapis.com/css">').includes('no-third-party-hosts'));
  assert.ok(rulesHit('src/lib/i18n.ts', 'const x = y as any;').includes('no-type-escapes'));
  assert.ok(rulesHit('src/lib/i18n.test.ts', 'it.only("x", () => {})').includes('no-focused-or-skipped-tests'));
  assert.ok(rulesHit('.github/workflows/ci.yml', 'target: temporary-public-storage').includes('no-third-party-uploads'));
});
test('check: clean site file passes; docs may mention forbidden words', () => {
  assert.deepEqual(rulesHit('src/pages/index.astro', '<main><h1>Hi</h1></main>'), []);
  assert.deepEqual(rulesHit('docs/spec.md', 'no <form>, no fonts.googleapis.com'), []);
});
