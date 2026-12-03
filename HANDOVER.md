# Handover

## Status (2026-12-02)

- Round 0 (bootstrap) done locally on `main`; no GitHub remote yet. No site code yet.
- Decided: GitHub Pages (public repo), Astro + TypeScript, dev-project portfolio, links-only contact, EN/IT/PT/ES.
- Study round 1 done: study A (visitors & rules, private in `docs/private/`),
  `docs/team/research/2026-12-02-tooling-and-design.md`. Backlog and dead ends updated from them.
- Repo-local git identity uses the GitHub noreply address (public history must not show a personal email).

## Open issues

- `CLAUDE.md` is a draft awaiting Alexandre's approval.
- Pending owner decisions: 12 items, listed in `docs/team/plans/2026-12-02-plan-1.md` → "Pending owner OKs".

## Next steps

See `docs/team/plans/2026-12-02-plan-1.md`.

## Deviations (robustness or constraints over a requirement)

| Date | Requirement | What we did instead | Why |
|---|---|---|---|
| 2026-12-02 | Product code stays in a private repo | Public repo | GitHub Pages on a free plan needs a public repo; a portfolio's source is normally public. Approved by Alexandre. |
| 2026-12-02 | Team includes database-reviewer and pentester | Not created | Static site: no database, no auth, no input. Re-add if a form, login or backend appears. |
| 2026-12-02 | Commit linting (commitlint) | Dependency-free Node script in a `commit-msg` hook | Same check, nothing installed. |

## Changelog

- 2026-12-02 — study round 1: visitors & rules, tooling & design; versions verified on npm.
- 2026-12-02 — bootstrap: project memory files, team manual, agent definitions, check script, commit hook.
