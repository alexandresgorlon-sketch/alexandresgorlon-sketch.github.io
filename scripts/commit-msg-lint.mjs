#!/usr/bin/env node
// Conventional Commits lint, no dependencies. Used by .githooks/commit-msg.
// Usage: node scripts/commit-msg-lint.mjs <message-file>
import { readFileSync } from 'node:fs';

const TYPES = 'feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert';
const HEADER = new RegExp(`^(${TYPES})(\\([a-z0-9][a-z0-9/-]*\\))?!?: \\S.*$`);
const TRAILER = /^[A-Za-z][\w-]*: \S|^BREAKING CHANGE: \S/;

export function lint(raw) {
  const lines = raw.replace(/\r\n/g, '\n').split('\n').filter((l) => !l.startsWith('#'));
  while (lines.length && lines.at(-1).trim() === '') lines.pop();
  const errors = [];
  const header = lines[0] ?? '';
  if (/^(Merge|Revert) /.test(header)) return errors; // git-generated messages
  if (!HEADER.test(header)) errors.push(`header must be "type(scope): subject" with type in ${TYPES.replace(/\|/g, ', ')}`);
  if (header.length > 100) errors.push(`header is ${header.length} chars (max 100)`);
  if (lines.length > 1 && lines[1].trim() !== '') errors.push('line 2 must be blank');

  // Final paragraph made only of "Token: value" lines is the trailer block (e.g. Co-Authored-By).
  const body = lines.slice(2);
  let trailerStart = body.length;
  for (let i = body.length - 1; i >= 0 && body[i].trim() !== ''; i--) {
    if (!TRAILER.test(body[i])) { trailerStart = body.length; break; }
    trailerStart = i;
  }
  body.forEach((l, i) => {
    if (l.length > 120) errors.push(`body line ${i + 3} is ${l.length} chars (max 120)`);
    if (i < trailerStart && TRAILER.test(l)) errors.push(`body line ${i + 3} starts with "Word:" and would parse as a footer`);
  });
  return errors;
}

if (process.argv[2]) {
  const errors = lint(readFileSync(process.argv[2], 'utf8'));
  for (const e of errors) console.error(`✗ commit message: ${e}`);
  process.exit(errors.length ? 1 : 0);
}
