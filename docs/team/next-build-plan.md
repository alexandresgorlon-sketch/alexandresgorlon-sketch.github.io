# Next build plan

Sources: study A "visitors and rules" (V-, R-, B- ids; kept private in git-ignored `docs/private/research/`) and
`docs/team/research/2026-12-02-tooling-and-design.md` (T-, D- ids).

## Backlog (ordered)

1. ✅ (round 1) **Scaffold by hand** (no `npm create astro`, T-3): `package.json`, `astro.config.mjs` (`site`, no `base`,
   i18n `prefixDefaultLocale: false`, `security.csp: true`), `tsconfig` strict. Telemetry off locally and in CI (T-15).
2. ✅ (round 1) **Deploy workflow**: plain GitHub Actions (checkout, setup-node 24, `npm ci`, build, upload-pages-artifact v5,
   deploy-pages v5), pinned by SHA, least-privilege permissions (T-23). Commit-lint script also run in CI (T-37).
3. ✅ (round 1) **Dependabot** for npm + github-actions, `commit-message.prefix: "chore(deps)"`, weekly, cooldown 7 days (T-39).
4. **Base layout**: BaseHead (self-canonical, hreflang ×4 + x-default, OG per locale), language switcher with
   endonyms and same-page links (T-8, D-7), theme via `prefers-color-scheme` + `light-dark()` (D-3), reduced motion.
5. **Projects collection** with a required schema: title, summary, problem, role, stack[], outcome, repo/demo
   links, date, updated, cover (B-1, V-4/V-6/V-19).
6. **Home skim layer**: name, role/stack line, 3–6 featured projects, CV, contact links (B-9).
7. **Privacy notice page ×4** + footer link (R-2..R-6, B-4) — pending owner OK.
8. **Email link** assembled by JS with an accessible no-JS fallback (R-12, R-13, B-8) — pending owner OK.
9. **Sitemap** (`@astrojs/sitemap` with i18n), 404 page (T-25, T-26).
10. **CI quality checks** (after launch-critical work): lychee `--offline`, `html-validate`, `@lhci/cli` with
    `upload.target: filesystem` only (T-30..T-35) — each install needs owner OK.
11. Check-script additions: missing-translation check, `lang` on every page, any `localStorage` use if the owner
    rules it out.

## Budgets (proposal, D-1, study B §4.8)

Home < 500 KB transfer · JS ≤ 30 KB gzipped per page (owner, 2026-12-03; enforced by check-dist) · CSS < 30 KB gz · cover images < 100 KB · Lighthouse ≥ 95 in all four
categories · LCP < 2.0 s mobile · CLS < 0.05.

## Debt ledger (`shortcut:` comments)

| Where | Shortcut | Why | Pay back when |
|---|---|---|---|
| `astro.config.mjs` CSP | `script-src` keeps 5 hashes of Astro runtime scripts though pages ship none (CR-8) | Astro adds them by default | when the first script lands: re-check, tighten |
| `ci.yml` | `upload-pages-artifact` calls an inner action by tag, not SHA (SEC-7) | GitHub-owned, outside our control | Dependabot bump of the action |
| CSP `<meta>` | placed after favicon/canonical links by Astro (SEC-5) | Astro injects it | if Astro allows ordering |

## Dead ends and corrections

(Read by the planner and the explorer at the start of each round.)

- 2026-12-02 — GitHub Pages cannot serve from a private repo on a free plan → public repo chosen.
- 2026-12-02 — `typescript@latest` is 7.0.2, but `@astrojs/check@0.9.12` accepts only TS 5/6 → pin `typescript@6.0.3`.
- 2026-12-02 — `npm create astro` downloads and runs `create-astro` → hand-write the scaffold instead.
- 2026-12-02 — Lighthouse CI `temporary-public-storage` publishes reports on Google Cloud Storage → never use it
  (also blocked by `scripts/check.mjs` rule `no-third-party-uploads`).
- 2026-12-02 — W3C online validator uploads our HTML; `vnu-jar` downloads Java; pa11y-ci is LGPL + Puppeteer;
  `@axe-core/cli` pulls Selenium → avoid.
- 2026-12-02 — GitHub Pages can't set HTTP headers: CSP via `<meta>` only, and `frame-ancestors` / clickjacking
  protection is impossible there (R-22). Astro's `security.csp` doesn't run in dev and doesn't support Shiki.
- 2026-12-02 — Astro 7 no longer auto-corrects invalid HTML, and Markdown uses the new Sätteri processor (T-6).
- 2026-12-03 — A new `<user>.github.io` repo gets legacy Pages auto-enabled, publishing `main`'s Markdown → switch the
  Pages source to GitHub Actions immediately after creating such a repo.
- 2026-12-03 — `gh pr merge` is denied by the lead's auto-mode classifier → Alexandre merges in the GitHub UI.
- 2026-12-03 — Git Bash rewrites `rev:path` args and `GIT_INDEX_FILE` paths → `MSYS_NO_PATHCONV=1` + `cygpath -w`.
