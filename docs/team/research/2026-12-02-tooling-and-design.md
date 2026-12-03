# Research: tooling and design for the portfolio site

Date: 2026-12-02. Scope: read-only web research on official docs and npm registry metadata. Nothing was cloned, installed or run.
Project context: static Astro + TypeScript site, GitHub Pages user site (`<user>.github.io`), 4 locales (en default, it, pt, es), links-only contact, no forms, no analytics, no cookies, minimal dependencies.

**Current Astro major: 7** (`astro@7.4.14` on npm `latest`; Astro 7.0 released 2026-06-22; Node `>=22.23.4`).

---

## 1. What was looked at

Astro (official)
- Install and setup: https://docs.astro.build/en/install-and-setup/
- Astro 7 release post: https://astro.build/blog/astro-7/ and upgrade guide https://docs.astro.build/en/guides/upgrade-to/v7/
- Astro 6 release post (Fonts API, CSP, Node 22): https://astro.build/blog/astro-6
- i18n routing guide: https://docs.astro.build/en/guides/internationalization/
- `astro:i18n` API reference: https://docs.astro.build/en/reference/modules/astro-i18n/
- Content collections: https://docs.astro.build/en/guides/content-collections/
- Images (`astro:assets`): https://docs.astro.build/en/guides/images/
- Fonts guide: https://docs.astro.build/en/guides/fonts/
- CLI reference (`astro check`, telemetry): https://docs.astro.build/en/reference/cli-reference/
- TypeScript guide: https://docs.astro.build/en/guides/typescript/
- Configuration reference: https://docs.astro.build/en/reference/configuration-reference/
- Telemetry page: https://astro.build/telemetry/
- Sitemap integration: https://docs.astro.build/en/guides/integrations-guide/sitemap/
- Deploy to GitHub Pages: https://docs.astro.build/en/guides/deploy/github/
- Theme toggle tutorial: https://docs.astro.build/en/tutorial/6-islands/2/
- create-astro README: https://github.com/withastro/astro/blob/main/packages/create-astro/README.md
- `examples/minimal/package.json`: https://github.com/withastro/astro/blob/main/examples/minimal/package.json
- withastro/action README and `action.yml`: https://github.com/withastro/action

npm registry metadata (version, licence, deps)
- https://registry.npmjs.org/astro/latest, `@astrojs/check`, `@astrojs/sitemap`, `typescript` (+ dist-tags), `@lhci/cli`, `linkinator`, `html-validate`, `pa11y-ci`, `@axe-core/cli`, `vnu-jar`, `@commitlint/cli`, `husky`

GitHub
- Custom Pages workflows: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- deploy-pages releases: https://github.com/actions/deploy-pages/releases
- upload-pages-artifact releases: https://github.com/actions/upload-pages-artifact/releases
- Dependabot options reference: https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference
- Dependabot security updates: https://docs.github.com/en/code-security/dependabot/dependabot-security-updates/about-dependabot-security-updates

Quality tools
- Lighthouse CI configuration: https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md
- Lighthouse README: https://github.com/GoogleChrome/lighthouse
- lychee README: https://github.com/lycheeverse/lychee and lychee-action: https://github.com/lycheeverse/lychee-action (+ releases)

Standards, SEO, privacy
- Conventional Commits 1.0.0: https://www.conventionalcommits.org/en/v1.0.0/
- githooks: https://git-scm.com/docs/githooks
- Google hreflang: https://developers.google.com/search/docs/specialty/international/localized-versions
- Google canonical: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Open Graph protocol: https://ogp.me/
- Core Web Vitals: https://web.dev/articles/vitals
- HTTP Archive Web Almanac 2025, page weight: https://almanac.httparchive.org/en/2025/page-weight
- LG München I, 3 O 17493/20 (Google Fonts), via press: https://www.theregister.com/2022/01/31/website_fine_google_fonts_gdpr/

Design
- MDN `prefers-reduced-motion`: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- MDN `color-scheme`: https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme
- W3C i18n, language navigation: https://www.w3.org/International/questions/qa-navigation-select
- Smashing Magazine, language selector UX: https://www.smashingmagazine.com/2022/05/designing-better-language-selector/
- Website Spec, language switcher: https://www.specification.website/spec/i18n/language-switcher/ (search summary only)
- StatCounter platform share: https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/worldwide (search summary only)
- Criteria Corp, hiring on mobile: https://www.criteriacorp.com/blog/has-the-mobile-revolution-reached-the-hiring-process (search summary only)
- Recruiter portfolio survey (UX design, anecdotal): https://uxdesign.cc/ever-wonder-how-recruiters-look-at-your-design-portfolio-cc8dd1ecb698 (search summary only)

---

## 2. Findings

Confidence: EXTRACTED = stated in the source; INFERRED (score) = my reading or combination of sources; AMBIGUOUS = sources conflict or unclear.

### 2.1 Tooling

| id | finding | source | confidence |
|---|---|---|---|
| T-1 | Current Astro is 7.x: npm `latest` = `astro@7.4.14`, MIT, `engines.node >=22.23.4`. Astro 7.0 released 2026-06-22 (Vite 8/Rolldown, Rust compiler, Rust Markdown processor "Sätteri" as default). | [npm](https://registry.npmjs.org/astro/latest), [blog](https://astro.build/blog/astro-7/) | EXTRACTED |
| T-2 | Install docs require Node "`v22.23.4` or higher"; odd-numbered Node versions (v23) unsupported. | [install](https://docs.astro.build/en/install-and-setup/) | EXTRACTED |
| T-3 | Minimal template: `npm create astro@latest <dir> -- --template minimal` (flags `--no-install`, `--no-git`, `--yes`, `--skip-houston`). This downloads and executes the `create-astro` package, i.e. running third-party code. | [create-astro](https://github.com/withastro/astro/blob/main/packages/create-astro/README.md) | EXTRACTED (second sentence INFERRED 0.9) |
| T-4 | The minimal example's `package.json` has one dependency, `astro ^7.4.14`, scripts `dev`/`build`/`preview`/`astro`, `"type": "module"`. It can be reproduced by hand without running create-astro. | [example](https://github.com/withastro/astro/blob/main/examples/minimal/package.json) | EXTRACTED / INFERRED 0.9 |
| T-5 | `astro` has 52 runtime deps, `sharp ^0.35.4` as optionalDependency, and no install/postinstall script. | [npm 7.4.14](https://registry.npmjs.org/astro/7.4.14) | EXTRACTED |
| T-6 | Astro 7 breaking changes relevant to us: invalid HTML no longer auto-corrected; whitespace stripped with JSX rules; Markdown default processor changed (remark/rehype plugins need `@astrojs/markdown-remark` unified mode). | [upgrade v7](https://docs.astro.build/en/guides/upgrade-to/v7/), [blog](https://astro.build/blog/astro-7/) | EXTRACTED |
| T-7 | i18n config: `i18n: { locales, defaultLocale, routing: { prefixDefaultLocale }, fallback }`. `prefixDefaultLocale` defaults to `false` (English served at `/`, others at `/it/`, `/pt/`, `/es/`). `fallbackType` defaults to `"redirect"` (alt. `"rewrite"`). Folder names in `src/pages/` must match locales. | [i18n guide](https://docs.astro.build/en/guides/internationalization/), [config ref](https://docs.astro.build/en/reference/configuration-reference/) | EXTRACTED |
| T-8 | `astro:i18n` exports `getRelativeLocaleUrl(locale, path?, opts?)`, `getAbsoluteLocaleUrl`, `getRelativeLocaleUrlList(path?)`, `getAbsoluteLocaleUrlList(path?)`, `getPathByLocale`, `getLocaleByPath`. No helper returns "this page in another locale"; we must strip the locale prefix ourselves and pass the rest as `path`. | [astro:i18n](https://docs.astro.build/en/reference/modules/astro-i18n/) | EXTRACTED |
| T-9 | Astro i18n has no hreflang helper; `getAbsoluteLocaleUrlList(path)` (needs `site`) is a natural source for `<link rel="alternate" hreflang>` tags. | same | EXTRACTED (first part) / INFERRED 0.8 |
| T-10 | Content collections (build-time): `src/content.config.ts`, `defineCollection` from `astro:content`, `glob` from `astro/loaders`, `z` from `astro/zod`; query with `getCollection()` + `render()`. Live collections (`src/live.config.ts`) need an adapter, so they are not for us. | [collections](https://docs.astro.build/en/guides/content-collections/) | EXTRACTED |
| T-11 | `astro:assets`: `<Image>`/`<Picture>` require `alt`; only images in `src/` are processed ("public/ ... always served or copied ... as-is"); default service is Sharp; width/height inferred for local images (no CLS); `layout` prop / `image.layout` generates `srcset`/`sizes`; `<Picture formats={['avif','webp']}>`. | [images](https://docs.astro.build/en/guides/images/) | EXTRACTED |
| T-12 | `astro check` runs type diagnostics on `.astro` and `.ts`, exits 1 on errors, "intended to be used in CI workflows". Flags: `--minimumFailingSeverity`, `--minimumSeverity`, `--noSync`. | [CLI ref](https://docs.astro.build/en/reference/cli-reference/) | EXTRACTED |
| T-13 | `astro check` needs `@astrojs/check` (0.9.12, MIT; deps: language-server, chokidar, yargs, kleur) with peer `typescript ^5.0.0 \|\| ^6.0.0`. **npm `typescript@latest` is now 7.0.2**, outside that peer range. Astro itself develops against `typescript ^6.0.3`. Pin `typescript@^6`. | [@astrojs/check](https://registry.npmjs.org/@astrojs/check/latest), [typescript dist-tags](https://registry.npmjs.org/-/package/typescript/dist-tags), [astro 7.4.14](https://registry.npmjs.org/astro/7.4.14) | EXTRACTED (recommendation INFERRED 0.85) |
| T-14 | tsconfig presets: `astro/tsconfigs/base`, `strict`, `strictest`; docs recommend `strict` or `strictest` for TS users and suggest `astro check && astro build`. | [TS guide](https://docs.astro.build/en/guides/typescript/) | EXTRACTED |
| T-15 | Astro CLI telemetry: anonymous usage (command, version, machine info, config/integrations, sanitized errors, AI agent if any); no env vars, file paths, contents or git remotes. Destination not named. Opt-out: `astro telemetry disable` or `ASTRO_TELEMETRY_DISABLED=1`. Appears on by default. | [telemetry](https://astro.build/telemetry/), [CLI ref](https://docs.astro.build/en/reference/cli-reference/) | EXTRACTED (on-by-default INFERRED 0.8) |
| T-16 | Fonts API: top-level `fonts` option "Added in: astro@6.0.0", not listed as experimental. Providers `fontProviders.local()`, `.fontsource()`, `.google()`; fonts are downloaded at build and served from our site (`_astro/fonts`); `<Font cssVariable preload />`; automatic metric-matched fallbacks. | [fonts guide](https://docs.astro.build/en/guides/fonts/), [config ref](https://docs.astro.build/en/reference/configuration-reference/), [Astro 6](https://astro.build/blog/astro-6) | EXTRACTED (stable status INFERRED 0.85) |
| T-17 | With the Fonts API, visitors never contact Google; only the build machine (GitHub runner) fetches from the provider. `fontProviders.local()` with committed woff2 files avoids any network fetch. | [fonts guide](https://docs.astro.build/en/guides/fonts/) | INFERRED 0.85 |
| T-18 | Loading Google Fonts from Google's CDN without consent was held a GDPR breach (LG München I, 20 Jan 2022, IP address passed to Google); single first-instance ruling. Self-hosting avoids the issue. Not legal advice. | [The Register](https://www.theregister.com/2022/01/31/website_fine_google_fonts_gdpr/) | EXTRACTED (from press, not judgment) |
| T-19 | GitHub Pages, user site: `site: 'https://<user>.github.io'`, no `base` needed. Repo Settings > Pages > Source = **GitHub Actions**. | [Astro deploy GH](https://docs.astro.build/en/guides/deploy/github/) | EXTRACTED |
| T-20 | Astro's example workflow: `actions/checkout@v7` + `withastro/action@v6` (build+upload) then `actions/deploy-pages@v5` in a `github-pages` environment; permissions `contents: read`, `pages: write`, `id-token: write`. | same | EXTRACTED |
| T-21 | `withastro/action` is a composite action: setup-node v7.1.0 (npm cache), actions/cache restore/save v6.1.0 (Astro cache), `actions/upload-pages-artifact` v5 with `include-hidden-files: true`; all third-party actions pinned by commit SHA. Inputs: `path`, `node-version` (default 24), `package-manager`, `build-cmd`, `cache`, `cache-dir`, `out-dir`. | [action.yml](https://github.com/withastro/action/blob/main/action.yml) | EXTRACTED |
| T-22 | Latest releases: `actions/deploy-pages` v5.0.1, `actions/upload-pages-artifact` v5.0.0 (v4 began excluding dotfiles; v5 added `include-hidden-files`). GitHub's own Pages doc page still shows v4 of both, so it lags. | [deploy-pages](https://github.com/actions/deploy-pages/releases), [upload-pages-artifact](https://github.com/actions/upload-pages-artifact/releases), [GH docs](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) | EXTRACTED / AMBIGUOUS (docs vs releases) |
| T-23 | Plain alternative to withastro/action: checkout, setup-node, `npm ci`, `npm run build`, `actions/upload-pages-artifact` (`path: dist`), then `deploy-pages`. Same result, all steps visible; one less third-party action (the remaining ones are GitHub's own). | [GH custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) | INFERRED 0.85 |
| T-24 | Pages limits: site up to 1 GB, 100 GB/month soft bandwidth, 10-min deploy timeout; not for commercial/e-commerce hosting; must not handle sensitive data. | [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | EXTRACTED |
| T-25 | A `404.html` in the publishing source is served as the custom 404 (Astro: `src/pages/404.astro`). GitHub Pages offers no way to set custom HTTP headers, so CSP must be a `<meta>` tag. | [GH 404](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site) | EXTRACTED (404) / INFERRED 0.8 (headers) |
| T-25b | Astro `security.csp` (added 6.0, default `false`): when enabled, "Astro will add a `<meta>` element" per page with `script-src`/`style-src` hashes. Limits: no dev mode, no `<ClientRouter />`, Shiki inline styles unsupported, external scripts need manual hashes. Fits a static GitHub Pages site. | [config ref](https://docs.astro.build/en/reference/configuration-reference/) | EXTRACTED |
| T-26 | `@astrojs/sitemap` 3.7.7 (MIT; deps `sitemap`, `zod`). Requires `site`. Emits `sitemap-index.xml` + `sitemap-0.xml`. `i18n: { defaultLocale, locales: { en: 'en', ... } }` adds `xhtml:link rel="alternate" hreflang` per URL, including self. Does not add `<link rel="sitemap">` to the head. `changefreq`/`priority` ignored by Google. | [sitemap docs](https://docs.astro.build/en/guides/integrations-guide/sitemap/), [npm](https://registry.npmjs.org/@astrojs/sitemap/latest) | EXTRACTED |
| T-27 | hreflang: HTML tags, HTTP headers or sitemap are equivalent; using more than one adds no benefit. Each version "must list itself as well as all other language versions". Fully-qualified URLs; ISO 639-1 codes; `x-default` for fallback. | [Google hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions) | EXTRACTED |
| T-28 | Canonical: absolute URLs; each language version should canonicalize to a page in its own language (i.e. self-canonical), never to another language. | [Google canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) | EXTRACTED / INFERRED 0.9 (self-canonical) |
| T-29 | Open Graph required: `og:title`, `og:type`, `og:image`, `og:url`; plus `og:locale` (`language_TERRITORY`, e.g. `it_IT`), `og:locale:alternate`, `og:image:alt`, `og:image:width/height`. | [ogp.me](https://ogp.me/) | EXTRACTED |
| T-30 | Lighthouse CI `@lhci/cli` 0.16.1 (Apache-2.0, 14 deps incl. `lighthouse` 13.6.0, express, inquirer). `collect.staticDistDir` serves `dist/` locally. Upload targets: `lhci` (default, own server), **`temporary-public-storage` = reports uploaded to Google Cloud Storage, public to anyone with the link, auto-deleted after a few days**, `filesystem` = local only. | [LHCI config](https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md), [npm](https://registry.npmjs.org/@lhci/cli/latest) | EXTRACTED |
| T-31 | Lighthouse CLI asks on first run whether to report runtime exceptions anonymously; `--no-enable-error-reporting` disables. Audit results are not sent remotely. Lighthouse's accessibility category is axe-core based, so it partly covers a11y. | [Lighthouse](https://github.com/GoogleChrome/lighthouse) | EXTRACTED (axe part INFERRED 0.8) |
| T-32 | lychee (Rust, Apache-2.0 OR MIT): binary/Docker/GitHub Action, not npm. `--offline` "Only check local files and block network requests"; `--root-dir`, `--base-url`, `--include-fragments`, `--exclude`. `lycheeverse/lychee-action` v2.9.0 bundles lychee v0.24.2. Online mode sends requests only to the linked URLs. | [lychee](https://github.com/lycheeverse/lychee), [action releases](https://github.com/lycheeverse/lychee-action/releases) | EXTRACTED (last sentence INFERRED 0.75) |
| T-33 | `linkinator` 8.1.0 (MIT, Node >=22, 11 deps) is the npm alternative for link checking. | [npm](https://registry.npmjs.org/linkinator/latest) | EXTRACTED |
| T-34 | `pa11y-ci` 5.0.0 is **LGPL-3.0-only** and depends on `puppeteer ^25.9.0` (which downloads a Chrome build at install). `@axe-core/cli` 4.14.1 (MPL-2.0) pulls `selenium-webdriver` + `chromedriver ~154`. Both are heavy for our "minimal deps" rule. | [pa11y-ci](https://registry.npmjs.org/pa11y-ci/latest), [axe cli](https://registry.npmjs.org/@axe-core/cli/latest) | EXTRACTED (Chrome download INFERRED 0.8) |
| T-35 | HTML validation: `html-validate` 11.24.0 (MIT, 6 deps, offline, Node `^22.22.0 \|\| >=24.8.0`). `vnu-jar` 26.11.28 (MIT) runs a postinstall that downloads Java. The W3C online validator would upload our HTML to W3C. | [html-validate](https://registry.npmjs.org/html-validate/latest), [vnu-jar](https://registry.npmjs.org/vnu-jar/latest) | EXTRACTED (online-upload INFERRED 0.9) |
| T-36 | Conventional Commits 1.0 MUSTs: `type[(scope)][!]: description`, "REQUIRED terminal colon and space"; body after one blank line; footers `Token: value` or `Token #value` with `-` for spaces; breaking change via `!` or `BREAKING CHANGE:` footer (uppercase; `BREAKING-CHANGE` synonym). Only `feat` and `fix` are defined; other types allowed but "not mandated". Units are not case-sensitive except BREAKING CHANGE. | [CC 1.0](https://www.conventionalcommits.org/en/v1.0.0/) | EXTRACTED |
| T-37 | `commit-msg` hook gets the message file path as `$1`, non-zero exit aborts, bypassable with `--no-verify`. `core.hooksPath` lets hooks live in a versioned folder (e.g. `.githooks`). Hooks are not transferred on clone, so each clone must run `git config core.hooksPath .githooks`. | [githooks](https://git-scm.com/docs/githooks) | EXTRACTED (clone part INFERRED 0.9) |
| T-38 | commitlint + husky cost: `@commitlint/cli` 21.3.0 (8 deps incl. config-conventional, yargs) + `husky` 9.1.7 (0 deps). A ~40-line Node script in `.githooks/commit-msg` covering T-36 (regex on the header, blank-line check, footer token check, allow `Merge `/`Revert "` headers) plus the same script run in CI over PR commits is a reasonable zero-dependency replacement. | [commitlint](https://registry.npmjs.org/@commitlint/cli/latest), [husky](https://registry.npmjs.org/husky/latest) | EXTRACTED / INFERRED 0.85 |
| T-39 | Dependabot: `version: 2`, `updates` with `package-ecosystem: "npm"` and `"github-actions"`, `directory: "/"`, `schedule.interval`, optional `groups`, `cooldown.default-days`, `commit-message.prefix` (+ `include: scope`), `labels`. Security updates must be enabled separately in repo settings. | [options ref](https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference), [security updates](https://docs.github.com/en/code-security/dependabot/dependabot-security-updates/about-dependabot-security-updates) | EXTRACTED |
| T-40 | Dependabot is free on public repos and sends nothing outside GitHub; it reads the manifest/lockfile and opens PRs. | (general GitHub knowledge, not confirmed on the fetched pages) | INFERRED 0.8 |

### 2.2 Design

| id | finding | source | confidence |
|---|---|---|---|
| D-1 | Core Web Vitals "good" at p75: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, segmented by mobile/desktop. | [web.dev](https://web.dev/articles/vitals) | EXTRACTED |
| D-2 | Web median (2025): mobile page ~2.2 MB, home page ~2.56 MB, JS ~646 KB. A static portfolio can sit far below this. | [Almanac 2025](https://almanac.httparchive.org/en/2025/page-weight) | EXTRACTED (Almanac figures slightly inconsistent) |
| D-3 | `<meta name="color-scheme" content="light dark">` before CSS helps "prevent unwanted screen flashes"; CSS `color-scheme` is Baseline since Jan 2022. `light-dark()` is Baseline "Widely available" (interoperable since May 2024), so it is safe for theme colours. | [MDN color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme), [MDN light-dark](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark) | EXTRACTED |
| D-4 | Astro's tutorial toggle: `<script is:inline>` reads `localStorage`, falls back to `prefers-color-scheme`, toggles a class on `<html>`. It does not put the script in `<head>`, so it does not guarantee no flash; to avoid flash the inline script must run in `<head>` before first paint. | [Astro tutorial](https://docs.astro.build/en/tutorial/6-islands/2/) | EXTRACTED / INFERRED 0.85 |
| D-5 | Persisting the theme in `localStorage` is not a cookie, but EU ePrivacy rules cover any device storage; a user-requested preference is generally treated as strictly necessary. Team should decide whether "no cookies" also means "no localStorage". Not legal advice. | — | INFERRED 0.6 |
| D-6 | `prefers-reduced-motion: reduce` → replace scale/pan/large movement with fades or nothing; write normal animation first, override later in the cascade. | [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) | EXTRACTED |
| D-7 | Language selector: label options in their own language (endonyms: English, Italiano, Português, Español); flags "are specific to countries, but languages often cross borders"; place in header (and optionally footer); no forced auto-redirects. | [Smashing](https://www.smashingmagazine.com/2022/05/designing-better-language-selector/), [W3C](https://www.w3.org/International/questions/qa-navigation-select) | EXTRACTED |
| D-8 | W3C: do not rely on browser language negotiation alone; keep visible links so users can override. Respect an explicit locale URL over a stored preference. | [W3C](https://www.w3.org/International/questions/qa-navigation-select), [Website Spec](https://www.specification.website/spec/i18n/language-switcher/) | EXTRACTED (Website Spec via search summary) |
| D-9 | "Switch keeps the same page" was not stated explicitly by the sources read; it follows from the page-by-page translation model and hreflang pairing (T-27). | — | INFERRED 0.8 |
| D-10 | Worldwide traffic ~60% mobile / ~39% desktop (StatCounter, Sep–Oct 2026), but pages disagreed by month. | [StatCounter](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/worldwide) (search summary) | AMBIGUOUS |
| D-11 | Recruiter-specific device data: one dated vendor blog says hiring professionals spend ~85% of hiring time on desktop/laptop; an informal survey says 80% of recruiters spend ≤3 min on a portfolio. No rigorous study found. | [Criteria](https://www.criteriacorp.com/blog/has-the-mobile-revolution-reached-the-hiring-process), [uxdesign.cc](https://uxdesign.cc/ever-wonder-how-recruiters-look-at-your-design-portfolio-cc8dd1ecb698) (search summaries) | AMBIGUOUS (unverified) |
| D-12 | Implication: design mobile-first (links get opened from LinkedIn/email on phones) but optimise the desktop scan; first screen must say who, what, and show 3–6 projects within seconds. | D-10, D-11 | INFERRED 0.65 |
| D-13 | Well-regarded portfolios share: single-column, text-first, short project entries (name, one-line outcome, stack, links), restrained motion, theme toggle. | example sites below | INFERRED 0.7 |

Example portfolios (checked reachable 2026-12-02):
- https://brittanychiang.com/ : single page, About/Experience/Projects/Writing; cards with title, description, screenshot, tech tags.
- https://paco.me/ : minimal single column; each project is a name plus a one-line description.
- https://rauno.me/ : craft-focused interaction details; compact header with bio, links and copy-email button.
- https://lynnandtonic.com/ : yearly redesigns, strong personality, "mode" toggle; shows design as part of the craft.
- https://www.joshwcomeau.com/ : playful but accessible motion, dark-mode toggle and a sound toggle (user control over effects).

---

## 3. Recommended stack and install list for day 3

Each item: (A) adopt the method without installing; (B) what installing takes. All installs need the owner's OK.

| # | Package / tool | Version found | Licence | Cost | What it writes | What it sends where |
|---|---|---|---|---|---|---|
| 1 | `astro` | 7.4.14 | MIT | free | `dist/`, `.astro/` (types), `node_modules/.astro` cache | Anonymous CLI telemetry to Astro unless disabled (T-15); registry download on install |
| 2 | `sharp` (comes with astro as optional dep) | 0.35.6 latest (astro asks ^0.35.4) | Apache-2.0 | free | processed images in `dist/_astro` | Nothing at runtime; no install script; native libvips arrives as platform packages `@img/sharp-*` / `@img/sharp-libvips-*` from npm |
| 3 | `@astrojs/sitemap` | 3.7.7 | MIT | free | `dist/sitemap-index.xml`, `sitemap-0.xml` | nothing |
| 4 | `@astrojs/check` (dev) | 0.9.12 | MIT | free | nothing (console) | nothing found |
| 5 | `typescript` (dev), **pin `^6`** | 6.x (latest 7.0.2 is outside the peer range) | Apache-2.0 | free | nothing | nothing |

Exact command for the owner to approve (B):
```
npm install --save-exact astro@7.4.14 @astrojs/sitemap@3.7.7
npm install --save-dev --save-exact @astrojs/check@0.9.12 typescript@6
```
(`typescript@6` resolves to the latest 6.x; note the resolved version in the lockfile. Commit `package-lock.json`.)

Per area:
- **Scaffold.** (A) Do not run `npm create astro`; hand-write `package.json` (as in T-4), `astro.config.mjs`, `tsconfig.json` (`extends: "astro/tsconfigs/strict"`), `src/pages/index.astro`. (B) `npm create astro@latest . -- --template minimal --no-install --no-git` executes `create-astro` from npm.
- **Config.** `site: 'https://<user>.github.io'`, no `base`; `trailingSlash: 'always'` to match `build.format: 'directory'` URLs (INFERRED 0.75); `i18n: { locales: ['en','it','pt','es'], defaultLocale: 'en', routing: { prefixDefaultLocale: false } }`. Do not configure `fallback` unless a page is genuinely untranslated (redirect pages are thin content).
- **Content.** One `projects` collection via `glob({ pattern: '**/*.md', base: './src/content/projects' })` with one file per project per locale (e.g. `en/foo.md`, `it/foo.md`) and a Zod schema (title, summary, role, stack[], links, cover image via `image()`, order, draft). Note T-6: Markdown is now processed by Sätteri.
- **Images.** Built-in `astro:assets`; keep sources in `src/assets/`; `<Picture formats={['avif','webp']}>` for covers; set `image.layout: 'constrained'` globally.
- **SEO head.** One `BaseHead.astro`: self-canonical absolute URL, `hreflang` links for all 4 locales + `x-default` → English (from `getAbsoluteLocaleUrlList`), `og:*` with `og:locale` (`en_US`/`it_IT`/`pt_BR` or `pt_PT`/`es_ES`) and `og:locale:alternate`, static 1200x630 OG PNGs per locale in `public/og/`. (A) for sitemap: a ~40-line `src/pages/sitemap.xml.ts` endpoint is possible; (B) `@astrojs/sitemap` with `i18n` (recommended: small, official). Use **either** sitemap hreflang or head hreflang for Google (T-27); head tags also help other engines, so both is acceptable but redundant.
- **Fonts.** (A) System font stack (zero bytes, zero requests), or one variable woff2 committed to the repo + `fontProviders.local()` (check its OFL licence). (B) nothing to install: Fonts API is built in. Never link `fonts.googleapis.com` from pages.
- **Type checks.** `"build": "astro check && astro build"`.
- **CSP.** (A) Set `security: { csp: true }` in `astro.config.mjs` (built in, nothing to install); test with `build` + `preview` because it is off in dev (T-25b). Code highlighting through Shiki is not supported with it, so prefer plain `<pre>` blocks in case studies.
- **Telemetry.** Run `npx astro telemetry disable` locally and set `ASTRO_TELEMETRY_DISABLED: 1` in CI env.
- **Deploy.** Recommend the plain workflow (T-23): `actions/checkout@v7`, `actions/setup-node@v7` (`node-version: 24`, `cache: npm`), `npm ci`, `npm run build`, `actions/upload-pages-artifact@v5` (`path: dist`), `actions/deploy-pages@v5`; `concurrency: { group: pages, cancel-in-progress: false }`; permissions as T-20. Pin actions by commit SHA. `withastro/action@v6` is an acceptable shortcut (it is SHA-pinned internally) but hides steps. Repo setting: Pages source = GitHub Actions.
- **CI quality checks (later, not day 3)**, all run against `dist/` on the runner, nothing uploaded:
  - Links: `lycheeverse/lychee-action@v2.9.0` with `--offline --root-dir $PWD/dist dist` on PRs (no npm dep), plus a weekly scheduled online run for external links. Alternative npm: `linkinator@8.1.0`.
  - HTML: `html-validate@11.24.0` (dev dep, offline). Avoid the W3C online validator (uploads HTML); avoid `vnu-jar` (Java download).
  - Lighthouse: `npx @lhci/cli@0.16.1 autorun` with `collect.staticDistDir: ./dist` and **`upload.target: filesystem`**, `--no-enable-error-reporting`. **Never `temporary-public-storage`** (public upload to Google Cloud Storage, T-30). Assert perf/a11y/SEO/best-practices ≥ 0.95.
  - Accessibility beyond Lighthouse: skip pa11y-ci (LGPL, Puppeteer) and `@axe-core/cli` (Selenium + ChromeDriver) for now; do manual keyboard + screen-reader passes.
- **Commit messages.** (The repo already has a commit-lint script and `.githooks/`; this confirms that approach.) (A) Yes: `.githooks/commit-msg` (sh shim calling `node .githooks/commit-msg.mjs "$1"`), `git config core.hooksPath .githooks` per clone (document it in README), plus a CI job running the same script on PR commits because `--no-verify` and fresh clones skip local hooks. Allowed types: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert. Mark the hook executable in git (`git update-index --chmod=+x`). (B) `@commitlint/cli@21.3.0 @commitlint/config-conventional@21.3.0 husky@9.1.7`: 3 direct packages for the same result; not recommended.
- **Dependabot.** `.github/dependabot.yml` with `npm` and `github-actions` ecosystems, weekly, `cooldown.default-days: 7`, one `groups` entry for minor+patch, `commit-message.prefix: "chore(deps)"` so PRs pass our commit lint (verify the generated header once). Enable alerts + security updates in Settings. Costs nothing, installs nothing.

---

## 4. Design direction proposal

1. **Structure: home + case studies.** Home (one page): hero with name, role, one-sentence pitch, location/availability and contact links; "Selected work" with 3–6 project cards; short About; Contact links (email `mailto:`, GitHub, LinkedIn, CV PDF per locale). Each project links to its own case-study page (`/projects/<slug>/`, `/it/projects/<slug>/` ...): context, my role, constraints, stack, what I built, result/metric, screenshots, links (live, repo). Recruiters scan the home in under 3 minutes (D-11); clients read case studies.
2. **Project card:** title, one-line outcome (not a feature list), 3–5 stack tags, role/year, 1 cover image (16:9, `<Picture>`), two text links ("Case study", "Code"/"Live"). Whole card not a single giant link; real links inside for accessibility.
3. **Typography:** system UI stack for text (or one self-hosted variable sans), monospace only for code/tags; fluid sizes with `clamp()`; body 1rem–1.125rem, line-height ~1.6, measure ≤ 65ch; strong contrast (WCAG AA minimum, 4.5:1 text).
4. **Theme:** follow `prefers-color-scheme` by default; header toggle (button with `aria-pressed`, accessible name per locale). Tiny `<script is:inline>` in `<head>` before CSS sets `data-theme` on `<html>` from storage or system; `<meta name="color-scheme" content="light dark">`; colours as CSS custom properties per theme. Decide D-5 (persist in localStorage or not).
5. **Motion:** only short opacity/translate fades on first view and hover; everything wrapped so `prefers-reduced-motion: reduce` removes it; no scroll-jacking, no parallax, no JS animation libraries.
6. **Language switcher:** in the header (and repeated in footer), a short list or `<details>` menu with endonyms "English · Italiano · Português · Español", each link `lang` + `hreflang` attributes, `aria-current` on the active one, pointing to the same page in that locale (T-8). No flags, no automatic redirect on browser language; at most a dismissible hint.
7. **Mobile-first:** design at 360–390 px first, then 768 and 1280+; tap targets ≥ 44 px; no hover-only information.
8. **Budgets (proposal):** LCP < 2.0 s on Lighthouse mobile, CLS < 0.05, INP trivially low; home page total transfer < 500 KB including images, CSS < 30 KB gz, JS < 5 KB (theme + menu only), ≤ 2 font files (or zero), cover images < 100 KB each; Lighthouse ≥ 95 in all four categories, enforced by LHCI asserts.

---

## 5. What was skipped or not checked

- Research was paused by a usage limit and resumed; after resuming, CSP (T-25b), the 404 page, `light-dark()` and `sharp` were checked. Still not confirmed on an official page: that GitHub Pages cannot set headers (T-25), and Dependabot pricing on public repos (T-40; the Dependabot pages read do not state it).
- Exact latest `typescript` 6.x version not found (registry `/typescript/6` returned 404; dist-tags only show `latest` = 7.0.2). Resolve with `npm view typescript@6 version` when the owner approves installs.
- Lighthouse CI GitHub App/status-check integration (which may send data to a third party) was not reviewed; recommendation is to not use it.
- `linkinator`, `html-validate`, `@lhci/cli` READMEs were not read for telemetry; only registry metadata (no install scripts were checked except for `astro` and `vnu-jar`).
- Astro i18n `fallback` behaviour in static builds (what the redirect pages look like) not verified.
- Recruiter device usage: no rigorous study found; D-10/D-11 come from search-result summaries, not fetched pages.
- `pt` variant (pt-BR vs pt-PT) for hreflang/`og:locale` is an owner decision, not researched.
- Did not review the GitHub Terms or EU/ePrivacy text directly; D-5 and T-18 are not legal advice.
- No third-party code was cloned, installed or run.
