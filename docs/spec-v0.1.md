# Spec v0.2 — Portfolio website

> 2026-12-03. Owner decisions folded in. Sections marked **TBD** wait on Alexandre's visual vision or content.
> Study ids: T-, D- → `docs/team/research/2026-12-02-tooling-and-design.md`; V-, R-, B- → study A, kept in git-ignored
> `docs/private/research/` (it contains notes about the owner).

## Purpose and vision

Show Alexandre's software work so a recruiter or client can, within a minute, see who Alexandre is, what Alexandre
builds, with which tools, and how to get in touch.

Owner's vision (2026-12-03): the site should **match Alexandre**, be **interactive and clean**, show **clearly
everything a visitor needs to know** about the person, and be **itself a display of knowledge and capability**.

How we read that:
- **Clean:** the skim layer (name, role, best work, contact) is readable in seconds, with no clutter (V-1, V-15).
- **Interactive:** interaction serves understanding — exploring a project, filtering by stack, seeing a decision
  play out — not decoration. Progressive enhancement: every page works and reads fully without JavaScript, and
  motion respects `prefers-reduced-motion` (R-15, D-6).
- **Display of capability:** the site's own craft is evidence — fast, accessible, correct in 4 languages, clean
  public source and history (V-4, V-22). Overengineering reads badly (V-10), so each interactive piece must earn
  its weight.
- **Matches Alexandre:** personality in copy and visual identity — **TBD from Alexandre's vision**.

## Visitors

| Who | Wants | Device |
|---|---|---|
| Recruiter | role fit, stack, recent projects, CV, contact — reads CV/LinkedIn first, site second | unverified; design mobile-first, optimise desktop scan (D-12) |
| Engineer / hiring manager | proof: repo + demo, own role, decisions, commit quality | desktop, likely |
| Freelance client | what Alexandre can deliver, outcomes, how to start; reads best in own language | unverified |

No accounts, no roles: every visitor sees the same public pages (one home for everyone, owner 2026-12-03).

## Pages (first version)

1. **Home** — name, one-line role/stack, 3–6 featured projects, CV link, contact links, "last updated".
2. **Projects** — each project has its own case-study page: problem, Alexandre's role, stack, what was built,
   outcome, date/updated, links (repo + live or recorded demo), images.
3. **About / CV** — short bio, experience, skills grouped as "use daily / have shipped with / learning" (no skill
   bars, V-7), CV download (PDF per language — TBD).
4. **Contact** — links only. Email: professional address coming from Alexandre; assembled by JS with an accessible
   no-JS fallback (R-12). No form.
5. **Privacy** — short notice in all 4 languages, linked from every footer: who runs the site, host = GitHub
   (logs visitor IPs), no cookies/analytics/forms, what happens to emails people send, rights, contact (R-6).
6. **404** page.

## Languages

English (default, at `/`), Italian (`/it/`), Portuguese — Brazilian, `lang="pt-BR"` (`/pt/`), Spanish (`/es/`).
Language switcher with each language's own name, no flags, keeps the same page (D-7). All four ship together; the
lead drafts IT/PT/ES and Alexandre or native speakers review before launch.

## Rules

- No cookies, no `localStorage`, no analytics, no forms, no third-party requests on page load (fonts self-hosted).
- Theme follows the system (`prefers-color-scheme`) — final look **TBD from Alexandre's vision**.
- WCAG 2.2 AA: contrast, keyboard focus, 24 px targets, `lang` on pages and mixed-language parts (R-14, R-15).
- SEO: titles, descriptions, self-canonical, hreflang ×4 + x-default, sitemap, Open Graph per locale.
- Budgets (study B, proposal): home < 500 KB, CSS < 30 KB gz, images < 100 KB each, Lighthouse ≥ 95.
  **JS budget TBD** — the study's < 5 KB conflicts with "interactive"; raising it is Alexandre's call.

## Out of scope (v0.2)

Blog, contact form, analytics, CMS, comments, custom domain (later), back end.

## Content needed from Alexandre

Visual vision; professional email; projects (name, one line, role, stack, outcome, repo/demo links, images); bio;
CV; LinkedIn/GitHub links; photo (optional).
