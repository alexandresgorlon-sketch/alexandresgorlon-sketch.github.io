# Round 1 report — site scaffold (2026-12-03)

PR #1 merged 2026-12-03 00:38 UTC (merge commit `24f2cb5`); deploy run `47004943740`: gate ✓, deploy ✓.
Live: https://alexandresgorlon-sketch.github.io/

## Verified after deploy

| Check | Result |
|---|---|
| `/`, `/it/`, `/pt/`, `/es/` | 200; `lang` en / it / pt-BR / es; self-canonical; translated heading |
| `/it` | 301 → `/it/` |
| `/nope/` | 404 page in all four languages |
| Old automatic Pages build (`/CLAUDE`, `/HANDOVER`) | 404 — replaced by the Actions deploy |
| `check-dist` rules against the live HTML | 5 / 5 pages ok |
| Browser (`/it/`) | styles applied under the CSP, 0 console messages, 0 cookies, 0 storage, 0 scripts |
| Headers | `Strict-Transport-Security: max-age=31556952` (GitHub's) |

## Findings summary

| id | severity | status |
|---|---|---|
| CR-1 check-dist ignored JS/storage | HIGH | fixed (JS budget 30 KB gz + cookie/storage ban) |
| CR-2 canonical/lang/OG not checked per page | MEDIUM | fixed |
| CR-3, SEC-4 gaps in third-party / file-type scan | LOW | fixed |
| CR-4, SEC-2, SEC-3 launcher crash, readiness, stale pid | MEDIUM/LOW | fixed (400 on bad URL, ready handshake, token-verified stop) |
| CR-5 404 switcher linked to missing pages | MEDIUM | fixed |
| CR-6 translation review not in HANDOVER | MEDIUM | fixed |
| CR-7 skip link unstyled | MEDIUM | fixed |
| CR-9..12 small robustness/type/cleanup items | LOW | fixed |
| CR-8 CSP allows 5 unused Astro script hashes | LOW | debt ledger |
| SEC-1 personal notes in public docs | MEDIUM | fixed before first push (docs/private/, history rebuilt) |
| SEC-5 no clickjacking protection on Pages | LOW | deviation (impossible on Pages) |
| SEC-6 repo hardening settings | LOW | fixed 2026-12-03 with owner OK (2 applied, 3 already GitHub defaults; verified) |
| SEC-7 inner action pinned by tag | INFO | debt ledger |
| SEC-8 no CI job timeouts | INFO | fixed (15 / 10 min) |

## Lessons

- A new `<user>.github.io` repo gets legacy Pages enabled automatically, which publishes the Markdown files of `main`.
  Switch the source to GitHub Actions right after creating such a repo.
- `gh pr merge` is blocked by this session's auto-mode classifier; Alexandre merges in the GitHub UI until a
  permission rule allows it.
- Git Bash path conversion mangles `rev:path` arguments and `GIT_INDEX_FILE`; use `MSYS_NO_PATHCONV=1` and
  `cygpath -w`, and check written blobs are non-empty.
