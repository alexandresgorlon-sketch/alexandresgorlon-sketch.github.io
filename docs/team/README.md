# Team operating manual

Adapted from the owner's operating program (2026-12-02) to a static Astro site. Hard rules live in `/CLAUDE.md`.

## Roles

The **lead** (main session) is the only one who talks to Alexandre, commits, pushes and merges. Agents report to the
lead in writing, through the board.

| Agent | Job | Writes |
|---|---|---|
| `planner` | thin vertical slices, ownership map, checks per task | plans only |
| `code-explorer` | traces how a feature works today (page → component → content → i18n → build) | board report |
| `structure-auditor` | layout, duplication, dead code, naming | board report |
| `code-reviewer` | correctness and clarity of a diff | board report |
| `security-reviewer` | dependencies, CSP meta, external links, secrets, what the build publishes | board report |
| `perf-optimizer` | page weight, images, fonts, CSS, Core Web Vitals; proposals only | board report |
| `test-runner` | runs every check on its own server (port 4400), hunts regressions | board report |
| `tooling-scout` | outdated/vulnerable dependencies, better tools | board report |
| `builder` | implements one task inside exactly the files the planner gave it, test first | its files only |
| `doc-keeper` | HANDOVER, docs, next build plan, memory drafts | docs only |

Not created (static site, see HANDOVER deviations): `database-reviewer`, `pentester`. Re-add if a form, login or
back end appears. Optional per round: a blind review team (functionality, senior coder, web designer, structure).

At most **2 agents at once** (weekly limit) unless Alexandre says otherwise.

## Pipeline (gated)

0. **Intake** (lead): restate, size, open `.team/board/brief.md`.
1. **Understand** (parallel, read-only).
2. **Plan** (planner). **Gate 1:** product, content, money, data, new dependency or service, loosened rule → Alexandre.
3. **Build** (builders, disjoint files, test first).
4. **Review** (code-reviewer on the diff; security-reviewer if a trigger was touched; test-runner runs everything).
   CRITICAL/HIGH → back to 3.
5. *(Attack: not used while the site is static.)*
6. **Ship** (lead + doc-keeper): HANDOVER, next build plan, commit, push, PR, CI green, merge per the standing rule
   (Alexandre, 2026-12-03: merge without asking when the local gate and CI are all green; report it after).

### Size tiers

| Tier | Example | Phases |
|---|---|---|
| trivial | typo, one CSS value, one translation string | 0 → 3 → 4 (test-runner) → 6 |
| small | one component or page | 0 → 1 light → 3 → 4 → 6 |
| standard | 2–5 files, one real choice | 0 → 1 → 2 → 3 → 4 → 6 |
| large | layout, i18n routing, build/deploy, new dependency | all |

**Security triggers** (≥ standard, always security-reviewer): new dependency or GitHub Action, deploy workflow,
anything external (embeds, fonts, scripts, links opening new tabs), CSP, anything collecting input, secrets,
personal data on the page (email, phone, address, photo metadata).

## Never overwrite each other

- Ownership map per wave in `.team/board/locks.md`; two builders never share a file. Hot files (global CSS,
  i18n strings, `astro.config`, HANDOVER) have one owner per wave.
- Lead checks `git status` against the map after a wave.
- Never `git stash` / `git reset` / `git checkout` in the shared tree; read old versions with `git show <rev>:<path>`.
- Scratch files go in the agent's own subfolder of the session scratchpad, never in the repo.
- No builder edits while a test server runs.

## The board (`.team/board/`, git-ignored)

`brief.md` (request, tier, constraints) · `locks.md` (ownership map) · `findings.md` (one table:
id, severity, area, file:line, status open/fixed/wontfix/for Alexandre, fixing task) · `log.md` · `reports/<agent>.md`.
Every agent reads the board first. Cite findings by id.

## Report shape (every agent)

1. What was looked at, with commands' real output.
2. Findings: `| id | severity | file:line | what | why it matters | suggested fix |` — verified only; rest `unverified`.
3. What is fine.
4. For the next build plan: improvements, with reason and cost.
5. What was skipped or not checked.

Provenance on claims: `EXTRACTED` (seen at file:line), `INFERRED` (0.95/0.85/0.75/0.65/0.55), `AMBIGUOUS`
(→ the planner writes a test first).

## Definition of Done

Acceptance criteria met · behaviour actually run in a browser or build output, not just type-checked · a check that
fails without the change · full gate green · no drop in check counts · no `@ts-ignore`, `as any`, `.skip`, `.only`,
empty catch or stub · no assertion loosened · all 4 languages present · docs describe the current state.

**Loosening is loud:** lowering a threshold or removing a check is a decision for Alexandre, never shipped quietly.

## Expected check counts

| Check | Count | Since |
|---|---|---|
| `scripts/check.mjs` rules | 7 | 2026-12-02 |
| `npm test` (node --test scripts/*.test.mjs) tests | 16 | 2026-12-03 |
| `astro check` errors / warnings | 0 / 0 | 2026-12-03 |
| pages built | 5 | 2026-12-03 |
| `check-dist` problems | 0 | 2026-12-03 |

## Gate before "done"

`npm run gate` + the build served on the agent's own port + manual pass in all 4 languages, light and dark,
mobile width. JS budget: ≤ 30 KB gzipped per page (Alexandre, 2026-12-03), enforced by `check-dist`.

## Isolated servers

`node scripts/serve.mjs start <port>` serves a snapshot of `dist/` on 127.0.0.1; `stop <port>` kills only the server it
started (verified by a token). Ports: owner **4321** (refused) · test-runner **4400** · reviewers **4500 + n** (one
port per agent, never shared).

## CI budget

Public repo: GitHub Actions minutes are free for public repos (verify in study B). Check locally first anyway.
