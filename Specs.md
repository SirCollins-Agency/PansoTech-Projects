# Specs — The Panso Portal

**Technical specification for `pansoportal.cculture.net`**
Version 1.0 · 30 November 2026 · Maintained by PSTP / PSTA

---

## 1. Overview

The Panso Portal is a **static, content-first website** that presents the Panso existence, the seven platforms and agencies, the public lifecycle, the magazine, and SCLA v0.0.1. It is designed to be:

- **Fast** — pre-rendered HTML at the edge, minimal JavaScript.
- **Portable** — plain-text content in Git; any static host can serve the build.
- **Accessible** — WCAG 2.2 AA target, keyboard-first, reduced-motion aware.
- **Private** — no database, no accounts, no third-party trackers.
- **Maintainable** — one framework, one styling layer, no runtime services.

**Non-goals (v1):** authentication, membership records, payments, comments, casework, file uploads, real-time data, a CMS UI.

---

## 2. Stack and rationale

| Layer | Choice | Version | Why |
|---|---|---|---|
| Site framework | Astro | 5.18.2 | Zero-JS by default, content collections, file-based routing |
| Styling | Tailwind CSS + `@tailwindcss/vite` | 4.3.5 | Design tokens in CSS, small output, no runtime |
| Language | TypeScript (strict) | via Astro | Typed data and content schemas |
| Content | Markdown + Zod schemas | built-in | Portable, diffable, editor-friendly |
| Fonts | Fraunces Variable, Inter Variable | Fontsource 5.3 | Self-hosted; no Google Fonts request |
| Hosting | Cloudflare Workers static assets | wrangler 4.169 | Global edge, free tier, custom domain, `_headers` |
| CI/CD | GitHub Actions | — | Build on PR, deploy on `main` |
| Analytics | None (privacy default) | — | Add only aggregate, disclosed tooling later |

**Why Astro 5 and not 7?** The build runtime is Node 22.23.3; Astro 7 requires ≥ 22.23.4. Astro 5 is the latest compatible major line for this environment and has the same content-collection model. Upgrade path: bump Node, then `npx @astrojs/upgrade` (see ADR-004).

**Why static assets on Workers rather than SSR?** The portal has no per-request logic. Static pre-rendering removes a database, a runtime, a scaling concern, and an attack surface. Cloudflare's current Pages implementation is Workers-backed; `wrangler deploy` is the supported path.

---

## 3. Architecture

```
┌──────────────────────────────┐
│  Git repository (source of   │
│  record: content, data, code)│
└──────────────┬───────────────┘
               │ push / PR
               ▼
┌──────────────────────────────┐        ┌─────────────────────┐
│  GitHub Actions              │        │  GitHub Secrets     │
│  npm ci → astro build →      │◀───────│  CLOUDFLARE_API_TOKEN│
│  wrangler deploy             │        │  CLOUDFLARE_ACCOUNT_ID│
└──────────────┬───────────────┘        └─────────────────────┘
               │ dist/ (HTML, CSS, assets, _headers)
               ▼
┌──────────────────────────────┐
│  Cloudflare edge             │
│  pansoportal.cculture.net    │
│  · static assets             │
│  · custom domain + TLS       │
│  · security headers          │
│  · immutable asset caching   │
└──────────────┬───────────────┘
               │ HTTPS
               ▼
          Panso people, PCDA, partners, the public
```

No server-side data store exists. The portal renders build-time data only.

---

## 4. Repository layout

```
Panso-Tech/
├─ Blueprint.md               Strategy, lifecycle, roadmap, metrics
├─ Specs.md                   This document
├─ Agent-Skills.md            Human and AI agent operating model
├─ README.md                  Quickstart and map
├─ AGENTS.md                  Instructions for coding agents
├─ backlog.json               Canonical public backlog (seed)
├─ astro.config.mjs           Site config: URL, static output, Vite plugins
├─ wrangler.jsonc             Worker name, assets directory, custom domain
├─ package.json               Scripts and pinned dependencies
├─ tsconfig.json              Strict TS
├─ .github/workflows/
│  ├─ ci.yml                  Build on every push and PR
│  └─ deploy.yml              Deploy `main` to Cloudflare
├─ public/
│  ├─ favicon.svg
│  ├─ apple-touch-icon.png
│  ├─ og.jpg                  1200×630 social card
│  ├─ llms.txt                Agent-readable summary
│  ├─ _headers                Security and cache policy
│  └─ .well-known/security.txt
├─ src/
│  ├─ components/             Header, Footer, Logo, Emblem, cards, CoverArt
│  ├─ content/mirror/*.md     Editorial pieces (7 in Vol. 1)
│  ├─ content.config.ts       Zod schema for the Mirror collection
│  ├─ data/                   site.ts, entities.ts, organs.ts, lifecycle.ts
│  ├─ layouts/Base.astro      Head, SEO, JSON-LD, header, footer, skip link
│  ├─ pages/                  Routes (see §5)
│  └─ styles/global.css       Tailwind theme tokens, base, components
└─ dist/                      Build output (git-ignored)
```

---

## 5. Routes

| Route | File | Rendering | Purpose |
|---|---|---|---|
| `/` | `pages/index.astro` | Static | Identity, entities, organs, Mirror, cycle, SCLA, CTA |
| `/about` | `pages/about.astro` | Static | Nature, origin, structure, culture |
| `/constitution` | `pages/constitution.astro` | Static | Full Constitution v0.0.4 with anchors |
| `/platforms` | `pages/platforms/index.astro` | Static | Platform and agency index |
| `/platforms/[slug]` | `pages/platforms/[slug].astro` | Static (7) | Organ mandate and reporting |
| `/mirror` | `pages/mirror/index.astro` | Static | Magazine index |
| `/mirror/[slug]` | `pages/mirror/[slug].astro` | Static (7) | Article, author, related |
| `/lifecycle` | `pages/lifecycle.astro` | Static | Sprint board, DoR/DoD, rituals |
| `/standards` | `pages/standards.astro` | Static | SCLA v0.0.1 and adoption |
| `/join` | `pages/join.astro` | Static | Roles, FAQ, contact |
| `/404` | `pages/404.astro` | Static | Not found |
| `/rss.xml` | `pages/rss.xml.ts` | Endpoint | Mirror feed |
| `/sitemap.xml` | `pages/sitemap.xml.ts` | Endpoint | Canonical URL list |
| `/robots.txt` | `pages/robots.txt.ts` | Endpoint | Crawl policy + sitemap |
| `/llms.txt` | `public/llms.txt` | Static | LLM/agent summary |
| `/.well-known/security.txt` | `public/` | Static | Disclosure contact |

Slugs are stable. Changing a slug requires a redirect entry and a note in the backlog.

---

## 6. Data model

### 6.1 Organ (`src/data/organs.ts`)

```ts
type Organ = {
  slug: string;                 // URL segment, stable
  code: string;                 // PRP, PRMP, POA, PHA, PESA, PCCA, PSTP
  name: string;
  kind: "Platform" | "Agency";
  tagline: string;              // one-line promise
  summary: string;              // 1–2 sentence description
  responsibilities: string[];   // 3–5 concrete mandates
  units?: { name: string; description: string }[];
  accent: "royal" | "gold" | "sage" | "clay";
};
```

### 6.2 Entity (`src/data/entities.ts`)

Eight immutable records: `slug`, `name`, `short`, `role`, `description`, `motif`. The motif is decorative only and hidden from assistive tech.

### 6.3 Mirror article (`src/content.config.ts`)

```ts
{
  title: string;
  dek: string;                 // standfirst, 1–2 sentences
  category: "Editorial" | "Identity" | "Standards" | "Technology" |
            "Governance" | "Culture" | "Health" | "Education";
  author: string;
  authorRole: string;          // defaults to "Contributing Agent"
  date: Date;                  // ISO in frontmatter
  readingTime: number;         // positive integer, minutes
  featured: boolean;           // exactly one true per edition
  cover: "royal" | "gold" | "sage" | "clay" | "night";
}
```

The collection loader is `glob({ pattern: "**/*.md", base: "./src/content/mirror" })`.

### 6.4 Backlog (`backlog.json`)

Schema in Blueprint §5. The lifecycle page currently consumes a typed seed in `src/data/lifecycle.ts`; Phase 1 will import `backlog.json` at build time and remove duplication. Until then, **`backlog.json` is the canonical record** and the TS seed must match it.

### 6.5 Site constants (`src/data/site.ts`)

Name, committee, versions, email, repository, navigation, and values. Single source for repeated copy.

---

## 7. Design system

### 7.1 Tokens (`src/styles/global.css`, Tailwind v4 `@theme`)

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#0B0912` | Hero, footer, primary text |
| `--color-royal` | `#221A4C` | Standard section, accents |
| `--color-gold` | `#D8B25C` | Rules, eyebrows, primary CTA |
| `--color-gold-bright` | `#F1D492` | Emphasis on dark |
| `--color-ivory` | `#F7F2E6` | Warm section background |
| `--color-paper` | `#FCFAF4` | Default page background |
| `--color-muted` | `#6F687E` | Secondary text |
| `--color-line` | `#E7E0D0` | Hairlines and borders |

Typography: `--font-display` Fraunces Variable, `--font-sans` Inter Variable. Fluid display scale via `clamp()` (`--text-display`, `--text-title`).

### 7.2 Components

| Component | Responsibility |
|---|---|
| `Base.astro` | `<head>` SEO/OG/JSON-LD, skip link, header, footer |
| `Header.astro` | Fixed nav, scroll state, scroll-progress hairline, mobile disclosure, active route |
| `Footer.astro` | IA, contact, version, attribution, watermark mark |
| `Brand.astro` | Lockup: mark, hairline rule, wordmark and caption |
| `Logo.astro` | Woven eight-point star — two interlaced lozenges, gold gradient, drawn solid below 56 px so it stays legible at icon sizes |
| `Emblem.astro` | Circular seal: orbit rings, `textPath` legend, medallion holding the mark (decorative) |
| `SectionHead.astro` | Eyebrow, title, intro, alignment |
| `ArticleCard.astro` | Cover, category, date, reading time, title, dek |
| `CoverArt.astro` | Deterministic CSS/SVG editorial cover (no stock images) |
| `OrganCard.astro` | Code, kind, name, tagline, link |

**Rule:** components hold layout and semantics; page files hold content composition. No component fetches data.

### 7.3 Imagery policy

v1 uses deterministic generated cover art (CSS gradients + woven SVG) rather than stock photography. This avoids licensing risk and keeps pages light. Phase 1 introduces consented community photography with captions and alt text naming the people shown.

---

## 8. Rendering and performance

- **Output:** `static`. All routes pre-rendered at build time.
- **JavaScript:** two small inline scripts — header (scroll state, progress hairline, menu toggle) and scroll reveals via `IntersectionObserver`, gated on a `.js` class so content is never hidden without JavaScript. No framework runtime, no hydration.
- **CSS:** Tailwind v4, inlined when small (`build.inlineStylesheets: "auto"`).
- **Fonts:** variable WOFF2, self-hosted, `font-display: swap`, two families only.
- **Images:** OG card, favicon and touch icon only; no hero bitmaps. All three are drawn from the same mark, so the identity stays consistent from tab to social card.
- **Caching:** `_headers` sets `max-age=31536000, immutable` on `/_astro/*`; HTML revalidates.

**Budgets**

| Metric | Budget | Notes |
|---|---|---|
| HTML per page | ≤ 80 KB uncompressed | Includes JSON-LD and inline SVG |
| CSS | ≤ 80 KB uncompressed (≈ 12 KB gzip) | Tailwind purges; measured 12.2 KB gzip |
| JS | ≤ 8 KB uncompressed | Two inline scripts, no runtime |
| Fonts | ≤ 220 KB total | Subset variable files |
| LCP (p75, 4G) | ≤ 1.8 s | Text LCP, edge-cached |
| CLS | ≤ 0.05 | No layout-shifting assets |
| Lighthouse Performance | ≥ 95 | Mobile |
| Lighthouse Accessibility | ≥ 95 | Mobile |

**Verification**

```bash
npm run build
du -sh dist
find dist -name "*.html" -exec wc -c {} + | sort -n | tail -5
# Optional: npx lighthouse https://pansoportal.cculture.net --preset=desktop
```

---

## 9. Accessibility (WCAG 2.2 AA)

Implemented:

- Semantic landmarks: `header`, `nav`, `main`, `footer`, `article`, `aside`.
- Skip link to `#main`; visible focus ring (2 px gold, 3 px offset).
- Keyboard-operable navigation and `<details>` FAQ; `aria-expanded` on the mobile toggle.
- Colour pairings chosen for AA contrast on their surfaces (ivory on ink, ink on gold).
- Decorative SVG marked `aria-hidden="true"`; no text baked into images.
- `prefers-reduced-motion` disables marquee and entrance animation.
- Fluid type, 1.85 line-height for prose, max measure ~46rem.
- Current page marked with `aria-current="page"`.

Known gaps (Phase 1): formal audit with assistive technology; high-contrast theme; translated interface strings.

**Manual checks before release**

1. Tab through every route; focus never disappears.
2. Zoom to 200%; no horizontal scrolling at 360 px.
3. Screen reader pass on header, nav, and one article.
4. `prefers-reduced-motion: reduce` stops all motion.
5. Every link has discernible text; no "click here".

---

## 10. SEO, social, and machine readability

- Canonical URL from `Astro.site`; one canonical per page.
- Open Graph + Twitter cards with `/og.jpg` (1200×630).
- JSON-LD `NGO` with name, URL, founder, parent organisation, topics.
- `sitemap.xml`, `robots.txt`, RSS 2.0 with `dc:creator`.
- `llms.txt` summarises the organisation, organs, and canonical routes.
- Headings follow a single `h1` per page; sections use `h2`/`h3` in order.
- `lang="en-NG"`, `hreflang` not yet required (single locale).

---

## 11. Security and privacy

**Headers** (verified on the live domain via `curl -I`):

```
Content-Security-Policy: default-src 'self'; img-src 'self' data:;
  style-src 'self' 'unsafe-inline'; font-src 'self';
  script-src 'self' 'unsafe-inline'; base-uri 'self';
  form-action 'self' mailto:; frame-ancestors 'none'; upgrade-insecure-requests
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

`style-src`/`script-src` allow inline because Astro inlines small styles and the header script. If this tightens later, use hashes or nonces.

**Privacy model**

- No cookies, no analytics, no third-party requests at runtime.
- No forms; contact is `mailto:` and GitHub issues. This is deliberate: no unauthenticated write endpoint exists.
- Community casework never enters the repository. The `privacy` field in the backlog is a hard gate, not a label.
- Secrets live only in GitHub Actions secrets and Cloudflare. `.gitignore` excludes `.env*` and `.dev.vars`.

**Credentials**

- `CLOUDFLARE_API_TOKEN` — scoped to the account; Pages/Workers and DNS edit.
- `CLOUDFLARE_ACCOUNT_ID` — account identifier, stored as a secret for consistency.
- Rotate on any suspicion of exposure; never paste tokens into issues, commits, or chat logs archived publicly.

---

## 12. Build and deployment

### Local

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # dist/
npm run preview    # serve dist/
```

Node requirement: **≥ 22.23.3** (Astro 5 line). `.nvmrc` may pin the current LTS.

### Production

`wrangler.jsonc` declares the Worker name, static assets, 404 handling, and the custom domain.

```bash
npx wrangler deploy
```

The custom domain `pansoportal.cculture.net` is bound to the Worker and TLS is managed by Cloudflare. The zone `cculture.net` remains the DNS authority.

### CI/CD

| Workflow | Trigger | Steps |
|---|---|---|
| `ci.yml` | push, PR | `npm ci` → `npm run build` → upload `dist` artifact |
| `deploy.yml` | push to `main`, manual | `npm ci` → `npm run build` → `wrangler deploy` |

Required repository secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

Set with `gh secret set` (see README). Never echo a secret into logs.

### Rollback

1. Cloudflare dashboard → Worker `pansoportal` → Deployments → redeploy the previous version.
2. Or `git revert <sha> && git push` and let CI redeploy.
3. Content rollback is a normal `git revert` of the Markdown file.

---

## 13. Content operations

### Add a Mirror article

1. Create `src/content/mirror/<kebab-slug>.md`.
2. Add frontmatter matching the schema (see §6.3).
3. Write in Markdown. Use `##` for sections; no HTML unless necessary.
4. Run `npm run build` — Zod will reject malformed frontmatter.
5. Open a PR. PCCA editorial review; PSTA technical review.
6. Merge to `main`; CI deploys.

### Add an organ

1. Append a record to `src/data/organs.ts` with a stable slug and unique code.
2. If it is a new *kind*, update the type and index pages.
3. Add the route to `sitemap.xml.ts`.
4. Add the organ to the PCC list on `/about` (automatic via data).
5. Announce in the Mirror and the next demo.

### Amend the Constitution or SCLA

1. Propose in the backlog with the full text diff.
2. Publish for ≥ 14 days (Article 6.2).
3. Record the decision and its rationale.
4. Update `site.ts` version strings and the relevant page.
5. Archive the prior version in Git (the history is the archive).

---

## 14. Testing and release checklist

**Automated (CI)**

- `npm ci` succeeds on a clean runner.
- `astro build` completes; no Zod or type errors.
- All routes exist in `dist/`.

**Manual (each release)**

- [ ] Home, About, Constitution, Platforms, Organ detail, Mirror, Article, Lifecycle, Standards, Join, 404 return 200.
- [ ] Mobile 360 px: no horizontal scroll; menu opens and closes.
- [ ] Desktop 1280 px: hero emblem does not collide with text.
- [ ] `console --errors` clean on every page.
- [ ] `curl -I` shows CSP and security headers.
- [ ] OG image resolves; RSS validates; sitemap lists new routes.
- [ ] No secret appears in `git diff` or build output.
- [ ] Version strings match the current Constitution and SCLA.

---

## 15. Architecture decisions

**ADR-001 — Static over dynamic.**
No database or server runtime. The portal is a publication, not an application. Revisit only when private, authenticated services are chartered.

**ADR-002 — Astro over a React framework.**
Content-heavy site with islands, not an app. Astro ships zero JS by default and keeps the content model in Markdown.

**ADR-003 — Cloudflare Workers static assets.**
The zone already lives on Cloudflare; edge hosting, TLS, and custom domains are one system. `wrangler deploy` is the current supported path.

**ADR-004 — Astro 5 pending Node upgrade.**
Astro 7 needs Node ≥ 22.23.4; the environment provides 22.23.3. Staying on Astro 5 avoids an unsupported runtime hack. Upgrade is a backlog item with a two-line change once Node advances.

**ADR-005 — Generated cover art.**
No stock photography in v1: avoids licensing and consent problems, keeps pages fast. Real, consented photography is a Phase 1 editorial project.

**ADR-006 — No public forms.**
No unauthenticated write path. Contact via `mailto:` and GitHub. A proposal form returns only when there is a moderation and spam plan.

**ADR-007 — Self-hosted fonts.**
No third-party font request; better privacy, performance, and resilience.

---

## 16. Future interfaces (only when chartered)

| Need | Likely interface | Preconditions |
|---|---|---|
| Proposal intake | Cloudflare Worker + Turnstile + KV | Moderation policy, privacy review |
| Membership directory | Worker + D1/KV, authenticated | PRMP/PSTA charter, consent model |
| Demo archive | R2 + signed uploads | Retention policy |
| Analytics | Cloudflare Web Analytics or none | Disclosure; aggregate only |
| Search | Build-time index (Pagefind) | No external service |

Each addition requires a backlog item, a privacy note, and a demo. The default answer is no.

---

*Specs v1.0 · Maintained by PSTP/PSTA · Review annually with the Constitution and SCLA.*
