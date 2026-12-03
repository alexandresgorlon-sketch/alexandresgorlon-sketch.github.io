# Portfolio website — project rules

> Status: **v0, approved by Alexandre on 2026-12-03; commands table updated with approval the same day.** Changes to this file need Alexandre's OK; propose exact lines.

Personal developer portfolio: software projects shown to recruiters and freelance clients, in English (default),
Italian, Portuguese and Spanish. Static site, Astro + TypeScript, hosted on GitHub Pages from a **public** repo.

## Hard rules

1. **No personal data collected.** No forms, no analytics, no cookies, no third-party embeds or CDN fonts/scripts.
   Changing this is an owner decision (it adds a privacy notice in 4 languages and a security review).
2. **Public repo exception (Alexandre, 2026-12-02).** The site's source is public because GitHub Pages on a free plan
   requires it. Everything else stays local: `.team/`, `.env*`, drafts, CV source files with private details.
   No tool that uploads code, results or source maps to a third party (coverage services, Lighthouse "temporary
   public storage", AI review bots) without Alexandre's OK.
3. **Ask before installing** any dependency, tool, plugin, MCP server, hook or GitHub App.
4. **Secrets never go in git;** never print a key or token, even in a report.
5. **All four languages ship together.** A page or string added in English gets IT/PT/ES in the same round
   (machine-drafted is fine, marked for review in HANDOVER).
6. **Accessibility basics are never cut:** semantic HTML, alt text, keyboard focus, contrast WCAG 2.2 AA,
   `prefers-reduced-motion` respected.
7. **Git:** Conventional Commits, header ≤100 chars, body lines ≤120. Never force-push, never rewrite pushed history,
   never `--no-verify`. In the shared tree never `git stash`, `git reset` or `git checkout` a file or branch.
8. **Robustness beats a requirement** when they conflict; record it under "Deviations" in `HANDOVER.md`.

## Commands

| What | Command | Status |
|---|---|---|
| Hard-rule check | `node scripts/check.mjs` (also the pre-commit hook) | 🟢 exists |
| Script tests | `npm test` | 🟢 16 tests |
| Commit lint (hook) | `git config core.hooksPath .githooks` (once per clone) | 🟢 exists |
| Dev server (owner's) | `npm run dev` → port **4321** — agents never touch it | 🟢 |
| Full gate | `npm run gate` (rules + tests + astro check + build + check-dist; link check later) | 🟢 |

Ports: owner **4321** · test-runner **4400** · reviewers **4500 + n**, one per agent (`scripts/serve.mjs`). Agent
servers listen on 127.0.0.1 only and stop only the process they started.

## Where things are

| Path | Holds |
|---|---|
| `HANDOVER.md` | status, open issues, next steps, changelog, deviations |
| `docs/spec-v0.1.md` | product spec |
| `docs/team/README.md` | team operating manual (pipeline, tiers, board, reports) |
| `docs/team/next-build-plan.md` | backlog, debt ledger, dead ends and corrections |
| `docs/team/plans/` · `research/` · `reports/` | round plans · studies · archived findings |
| `.team/board/` (git-ignored) | the round's scratch: brief, locks, findings, log, reports |
| `.claude/agents/` | agent definitions |
| `scripts/` | check and commit-lint scripts |
| `.githooks/` | local git hooks |

## Working style

- Lifecycle: Define → Plan → Build → Verify → Review → Ship. Rounds are PRs.
- Map first (`git ls-files`, Grep with real names), then read only located lines.
- Write only what the task needs; never cut validation, accessibility or security. Shortcuts get a `shortcut:`
  comment and a debt-ledger entry.
- Updates to Alexandre: colour-coded (🟢🟡🔴🔵⚪), short, with what was checked and the real result.
