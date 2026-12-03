# Handover

## Status (2026-12-03)

- **Live** at https://alexandresgorlon-sketch.github.io/ since 2026-12-03 (PR #1 merged, deploy verified —
  `docs/team/reports/2026-12-03-round-1-scaffold.md`).
- Round 1 (D3 scaffold) merged: Astro 7 site, en / it / pt (pt-BR) / es home + 4-language 404,
  language switcher, SEO head, sitemap, CSP meta, zero JavaScript, theme follows the system. Visual design is
  deliberately neutral until Alexandre's vision arrives.
- Gate: `npm run gate` = hard-rule check (7 rules) + 16 script tests + `astro check` + build + `check-dist`.
- CI (`.github/workflows/ci.yml`): gate on every PR/push, Pages deploy from `main` only; Dependabot weekly.
- Reviews done: code-reviewer (CR-1..12) and security-reviewer (SEC-1..8); all fixed or recorded below.
- Public repo content (Alexandre, 2026-12-03): code + process docs are public; owner-private notes live in
  git-ignored `docs/private/` (study A included). Repo-local git identity is the GitHub noreply address.

## Open issues

- **Translations need review:** all IT/PT/ES strings in `src/i18n/ui.ts` are machine-drafted by the lead; Alexandre
  or native speakers review before launch (hard rule 5).
- Waiting on Alexandre: visual vision, professional email, content (see plan 1 → "Pending owner input").
- Repo hardening (SEC-6) done 2026-12-03 with Alexandre's OK, verified by API: deploys only from `main`, default
  CI token read-only, secret scanning + push protection on, private vulnerability reporting on, ruleset
  `protect-main` (no deletion, no force-push), fork PRs from first-time contributors need approval, Pages from
  GitHub Actions with HTTPS enforced.
- `gh pr merge` is blocked for the lead by the auto-mode classifier: Alexandre merges PRs in the GitHub UI.

## Next steps

See `docs/team/plans/2026-12-02-plan-1.md`.

## Deviations (robustness or constraints over a requirement)

| Date | Requirement | What we did instead | Why |
|---|---|---|---|
| 2026-12-02 | Product code stays in a private repo | Public repo | GitHub Pages on a free plan needs a public repo; a portfolio's source is normally public. Approved by Alexandre. |
| 2026-12-02 | Team includes database-reviewer and pentester | Not created | Static site: no database, no auth, no input. Re-add if a form, login or backend appears. |
| 2026-12-02 | Commit linting (commitlint) | Dependency-free Node script in a `commit-msg` hook, also run in CI | Same check, nothing installed. |
| 2026-12-03 | Clickjacking protection | Not possible | GitHub Pages can't send headers and `frame-ancestors` doesn't work in a CSP `<meta>` (SEC-5). Low impact: no actions on the site. |
| 2026-12-03 | Dependabot commits fully linted | CI lints only the header of Dependabot commits | Their bodies use `key: value` lines that our "no Word: line in body" rule would reject. |
| 2026-12-03 | Clean history from day 1 | Unpushed local history rebuilt before the first push | Personal notes had been committed locally; they must never reach the public repo (SEC-1). |

## Changelog

- 2026-12-03 — round 1: Astro scaffold, i18n, CI + Pages deploy, check-dist, isolated server; review fixes.
- 2026-12-03 — owner decisions recorded; spec v0.2 with the vision; study A moved to `docs/private/`.
- 2026-12-02 — study round 1: visitors & rules, tooling & design; versions verified on npm.
- 2026-12-02 — bootstrap: project memory files, team manual, agent definitions, check script, commit hook.
