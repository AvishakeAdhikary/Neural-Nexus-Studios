# AGENTS.md

Guide for any AI coding agent (Claude Code, Codex, Cursor, Copilot…) and human maintainer
working on **Neural-Nexus-Studios**, the site of Neural Nexus Studios: Avishake Adhikary's
independent, one-person studio (not a registered company). `CLAUDE.md` imports this file.
Live at https://avishakeadhikary.github.io/Neural-Nexus-Studios/.

## Stack

Next.js 16 App Router, static export (`output: "export"`, `basePath: /Neural-Nexus-Studios`)
to GitHub Pages. React 19, plain JavaScript (`jsconfig.json` path alias `@/*`), Tailwind CSS 4
(CSS-first, `app/globals.css`), lucide-react icons, self-hosted JetBrains Mono, Inter and Geist Mono.
No animation libraries.

## Design

The site follows `design-language` (tokens generated from the portfolio):

- Kit copies: `app/tokens.css`, `app/tailwind4-theme.css`, `app/reveal.css`, `lib/settings.js` and
  `lib/reveal.js`. Never edit them here; change `design-language` and copy them again.
- `app/globals.css` holds the same utilities as the portfolio (`hud`, `panel`, `glow`, `bg-grid`,
  `link-mono`, `spotlight`) plus the site's `.btn` (pill), `.btn-primary`, `.card` and `.link`.
  Use theme colors (`text-foreground`, `text-muted-foreground`, `text-signal`, `border-border`), never
  raw hex or zinc.
- Motion is CSS only: `data-reveal` (with `--i` for stagger) reveals blocks, `components/Effects.jsx`
  is the one client island (reveal + card spotlight). Settings (`nns-settings` in localStorage:
  motion full|system|reduced, cursor) are applied before paint by the head script in `app/layout.js`.
  Motion is Full by default; never read `prefers-reduced-motion` directly.
- Kept unique: the org voice, the hero (typing title, chat bubbles, orbs), the legal pages and the
  logo's own `#FF5252` accent node (`components/NnsMark.jsx`, drawn from the knowledge base's
  `assets/nns` logo without the wordmark text).
- `tests/design.spec.mjs` checks tokens, reveal, Reduced motion and the title layout.

## Commands

| Command | What it does |
|---|---|
| `npm run knowledge` | Fetch the studio's approved public facts into `data/knowledge/` (git-ignored; runs before `dev` and `build`). Local: `PKB_SOURCE=../personal-knowledge-public`, or a preview: `PKB_SOURCE=../personal-knowledge-base/.cache/preview PKB_ALLOW_PREVIEW=1` |
| `npm run dev` | Dev server under `/Neural-Nexus-Studios` |
| `npm run build` | Static export to `out/` (+ Windows segment-file workaround, no-op on CI) |
| `npm start` | Serve `out/` like GitHub Pages on port 3000 |
| `npm run lint` | ESLint 10 flat config, zero warnings |
| `npm test` | Playwright on `out/`: every route × Chromium/Firefox/WebKit × 390/1440 px (no console noise, no overflow, no failed requests), the knowledge checks, and the low-spec budget |

## Where the truth lives

**Studio facts are not edited here.** Name, tagline, mission, values, about, founding month,
founder, location, contact email, products (Microsoft Store ids, prices, release links) and
the studio's projects come from the knowledge base export. Change them in
`personal-knowledge-base` and publish; its publish run rebuilds this site.

| Data | File | Notes |
|---|---|---|
| Approved public facts | `data/knowledge/` | `v1/organizations/neural-nexus-studios.json`, `v1/person.json` (founder), `v1/products.json`, `v1/projects.json`, `v1/llms/neural-nexus-studios.md`. sha256-checked, never hand-edited. |
| Adapter | `data/studio.js` | `studio` (org facts), `projects` (projects the studio owns, joined with their product: Store listing → installer link, releases, source, website; Store products first, then newest). Throws on a missing file or founder. |
| Mail link | `lib/mailto.mjs` | Contact writes into the visitor's own mail app; no server, no third party. |
| Studio copy | `app/page.js` (hero badge = tagline, hero text = mission), `app/about/page.js` | Read from `studio`. |
| Site-only copy | `app/focus/page.js`, home "Focus Areas" and "Approach" | The owner's own words; change only when asked. |
| Legal | `data/legal/nexremote-{privacy,terms}.md` → `/nexremote/privacy`, `/nexremote/terms` | Linked from the NexRemote Store listing; keep the URLs stable. |
| AI summary | `app/llms.txt/route.js` | The knowledge base's studio brief + this site's pages. |

Private products (NexCode, NexGuild) never appear: they are private in the knowledge base, so
the export does not contain them. Don't add them here.

## Rules

- Never invent studio facts, products, prices, dates or claims; ask the owner.
- Zero console errors or warnings in every browser; every page passes at 390 and 1440 px.
- Keep `/nexremote/privacy` and `/nexremote/terms` working (Store compliance).
- The phone number and personal details of the founder never appear here.

## Automation

- **Deploy** (`deploy.yml`): push to `main`, manual, or dispatched by the knowledge base's
  publish run when studio data changes. lint → audit (zero) → build (fetches knowledge; a
  fetch failure fails the build and the last deploy stays live) → Playwright ×3 + low-spec → Pages.
- **Maintenance** (`maintenance.yml`, owner or the dashboard's fleet button only):
  `scripts/maintenance.mjs` updates dependencies within `.github/update-policy.json` and runs
  the gates; green commits and dispatches the deploy, red opens a pull request.
- **Dependabot** monthly. Shared files (`scripts/maintenance.mjs`, `scripts/sync-knowledge.mjs`,
  `scripts/fix-export-segments.mjs`, `tests/{lowspec,routes,serve}.mjs`, `maintenance.yml`) are
  copies of canonical files; edit the canonical copy (design-language templates, or the
  knowledge base for the sync client), not these.

<!-- ecosystem:start -->
## Ecosystem (shared by every repo; edit the canonical copy in design-language/templates/ECOSYSTEM.md)

This repo is one of ten owned by Avishake Adhikary (GitHub id 32614982). Each repo works on
its own; this section is the shared map, so a session opened in any single repo knows how it
fits. When all repos are cloned side by side in one folder, relative paths such as
`../personal-knowledge-public` work as written.

| Repo | Visibility | Role |
|---|---|---|
| `personal-knowledge-base` | private | Canonical facts (YAML entities + JSON Schemas), `pkb` CLI, MCP server, owner dashboard and contact gate (Cloudflare Workers). The only place facts change. |
| `personal-knowledge-public` | public, generated | Fail-closed export of approved public facts: `/v1/*.json`, `v1/llms/*.md`, schemas, types, sync client. One orphan commit; never edited by hand. Served at https://avishakeadhikary.github.io/personal-knowledge-public/ |
| `career-documents` | private | Tailored CVs and cover letters generated from the knowledge graph (Markdown, HTML, PDF, DOCX); every bullet cites fact ids. |
| `design-language` | public | Design system from the portfolio: tokens, foundations, recipes, templates (`maintenance.yml`, tests), agent skills. |
| `avishakeadhikary.github.io` | public | Portfolio and design authority. Owns the origin root: `robots.txt`, `/llms.txt`, `/.well-known/`, `/design/tokens.json`. |
| `Neural-Nexus-Studios` | public | The owner's one-person studio site (products, Store listings, legal pages). |
| `blog` | public | "monolog" blog; posts are Markdown, edited locally or in the dashboard's blog editor. |
| `OS-Portfolio` | public | Desktop-OS-style portfolio (Vue). |
| `3D-Portfolio` | public | Physics-driven 3D portfolio (vanilla ES modules, vendored three.js + Rapier). |
| `steam-profile-enhancer` | public | Standalone tool. Never consumes knowledge; only dependency updates are allowed. |

How facts flow:
1. The owner edits `personal-knowledge-base` (dashboard, CLI, or an AI change proposed as a PR).
2. `pkb publish` runs every gate: schema validation, visibility allowlist, the owner's approval
   hash, embargo dates, leak scan. Any failure publishes nothing.
3. Sites fetch only what they need at build time with `scripts/sync-knowledge.mjs`
   (sha256-checked against the manifest; failure fails the build, so the last deploy stays live).
   `PKB_SOURCE` overrides the source (a URL or a local folder). Fetched files are git-ignored.
4. A local preview export (`pkb preview`) skips only the approval gate; the sync client refuses it
   in CI and unless `PKB_ALLOW_PREVIEW=1`, so unapproved data never ships.

How design flows: the portfolio's `globals.css` → `/design/tokens.json` → `design-language`
token files → each site adapts them (recorded divergences allowed). The portfolio's look never
changes without the owner's approval.

Rules that hold in every repo:
- Never invent facts (dates, metrics, employers, titles, skills). Facts come from the knowledge
  base; a site-only fact needs the owner's confirmation. Ask instead of guessing.
- Unknown visibility is private. The phone number and birth year never appear in public output.
  Photos may be shown but not used for AI training or likeness generation.
- Only the owner modifies or approves anything. Being signed in to GitHub as the owner is the
  approval; agents never record approvals and never push to `main` of the knowledge base.
- Free tiers only, no databases: Git is the database and the audit trail.
- Zero console errors or warnings, `npm audit` at zero, every bug gets a regression test.
- Motion is Full by default; only an explicit Performance/Reduced setting reduces it.
- How things are built: `design-language/PRINCIPLES.md` (security, then truth, then a working
  product, then performance and motion; SVG first, no GIFs; loading screens measure real work;
  every resource released; GPU first with CPU fallback; work off the UI thread). New or
  existing repo, and ready-made agent prompts: `design-language/GUIDE.md`.
- Every website has a social card (Open Graph image made from SVG, `components/opengraph.md`).
- Dependencies: `.github/update-policy.json` + `maintenance.yml` (owner or the fleet button only).
- Funding: `.github/FUNDING.yml` is identical in every repo; the canonical copy is
  `design-language/templates/github/FUNDING.yml` (never edit a copy).
- Community health files (code of conduct, contributing guide, security policy, support, issue
  and pull request templates) come from the public `AvishakeAdhikary/.github` repository, which
  GitHub applies to every repo without its own; add one to a repo only to override it.
<!-- ecosystem:end -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
