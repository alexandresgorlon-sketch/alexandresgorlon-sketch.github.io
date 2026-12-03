#!/usr/bin/env node
// Hard-rule check: fails on what CLAUDE.md forbids. No dependencies.
// Usage: node scripts/check.mjs   (exit 1 on any violation)
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

// Tracked + untracked-but-not-ignored files: what a commit could contain.
const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { encoding: 'utf8' })
  .split('\n')
  .filter(Boolean);

const SELF = new Set(['scripts/check.mjs', 'scripts/scripts.test.mjs']);
const isSite = (f) => /^(src|public)\//.test(f);
const isWorkflow = (f) => /^\.github\/workflows\//.test(f);
const isBinary = (f) => /\.(png|jpe?g|gif|webp|avif|ico|pdf|woff2?|ttf|otf|zip)$/i.test(f);

export const RULES = [
  {
    id: 'no-private-files',
    what: 'secret or private files must not be committed (.env, keys, .team/, docs/private/)',
    pathTest: (f) => /(^|\/)\.env(\.|$)(?!example$)/.test(f) || /\.(pem|key|p12|pfx)$/i.test(f) ||
      /^(\.team|docs\/private)\//.test(f),
  },
  {
    id: 'no-secret-strings',
    what: 'token- or key-like strings',
    scope: (f) => !SELF.has(f),
    re: /\b(gh[opsu]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|sk-ant-[A-Za-z0-9-]{20,}|AKIA[0-9A-Z]{16})\b|-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  },
  {
    id: 'no-forms',
    what: 'no forms on the site (links-only contact, no personal data collected)',
    scope: isSite,
    re: /<form[\s>]/i,
  },
  {
    id: 'no-third-party-hosts',
    what: 'no analytics, CDN fonts/scripts or embeds (privacy rule)',
    scope: isSite,
    re: /(google-analytics\.com|googletagmanager\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|youtube\.com\/embed|connect\.facebook\.net|plausible\.io|hotjar\.com)/i,
  },
  {
    id: 'no-type-escapes',
    what: 'no @ts-ignore, @ts-nocheck or "as any"',
    scope: (f) => isSite(f) || (/^scripts\//.test(f) && !SELF.has(f)),
    re: /@ts-ignore|@ts-nocheck|\bas any\b/,
  },
  {
    id: 'no-focused-or-skipped-tests',
    what: 'no .only( or .skip( in tests',
    scope: (f) => /\.(test|spec)\.[cm]?[jt]sx?$/.test(f) && !SELF.has(f),
    re: /\b(it|test|describe)\.(only|skip)\(/,
  },
  {
    id: 'no-third-party-uploads',
    what: 'CI must not upload code or results to third parties without owner OK',
    scope: isWorkflow,
    re: /temporary-public-storage|codecov|coveralls|sonarcloud|deepsource/i,
  },
];

export function checkFile(path, text) {
  const hits = [];
  for (const r of RULES) {
    if (r.pathTest) {
      if (r.pathTest(path)) hits.push({ rule: r.id, path, line: 0, what: r.what });
      continue;
    }
    if (text == null || !r.scope(path)) continue;
    text.split('\n').forEach((l, i) => {
      if (r.re.test(l)) hits.push({ rule: r.id, path, line: i + 1, what: r.what });
    });
  }
  return hits;
}

// Run only when executed directly (tests import RULES/checkFile). Old Node lacks import.meta.main: fail loudly.
if (import.meta.main === undefined) {
  console.error('✗ this Node version lacks import.meta.main — need Node >= 22.18 (package.json engines)');
  process.exit(1);
}
if (import.meta.main) {
  const hits = [];
  for (const f of files) {
    let text = null;
    if (!isBinary(f)) {
      try { text = readFileSync(f, 'utf8'); } catch { text = null; } // deleted-but-tracked file: path rules still apply
    }
    hits.push(...checkFile(f, text));
  }
  for (const h of hits) console.error(`✗ [${h.rule}] ${h.path}${h.line ? ':' + h.line : ''} — ${h.what}`);
  console.log(`check: ${RULES.length} rules, ${files.length} files, ${hits.length} violation(s)`);
  process.exit(hits.length ? 1 : 0);
}
