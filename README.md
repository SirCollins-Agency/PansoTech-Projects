# The Panso Portal

**The digital home of the Panso existence — at home and in the diaspora.**

Live: **[pansoportal.cculture.net](https://pansoportal.cculture.net)**

The portal of **The Panso Platforms Committee (TPPC)** — a committee of platforms and agencies serving the Panso Tribe, established by resolution of PCDA, and the reference implementation of the *Standard for Community Life and Community Agencies* (SCLA v0.0.1).

Built with Astro, Tailwind CSS, and Cloudflare's edge. Static by default, accessible, private, and portable.

---

## What is here

| Route | What you will find |
|---|---|
| `/` | The existence, the eight entities, seven organs, the Mirror, the cycle |
| `/about` | Nature, origin, structure, culture |
| `/constitution` | Constitution v0.0.4, in full |
| `/platforms` | Every platform and agency, with mandates |
| `/mirror` | The Panso Mirror — Vol. 1, seven pieces |
| `/lifecycle` | Public backlog, sprint board, DoR/DoD, rituals |
| `/standards` | SCLA v0.0.1 and how to adopt it |
| `/join` | Serve, propose, partner, attend |

Also published: `/rss.xml`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/.well-known/security.txt`.

---

## Quickstart

Requires **Node ≥ 22.23.3** and npm.

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # preview the production build
```

No environment variables are needed to build or run locally.

---

## Deploy

Production is Cloudflare Workers static assets, declared in `wrangler.jsonc` and bound to `pansoportal.cculture.net`.

```bash
npx wrangler deploy
```

CI/CD (`.github/workflows`):

- `ci.yml` builds every push and pull request.
- `deploy.yml` builds and deploys `main` to Cloudflare.

Required repository secrets:

```bash
gh secret set CLOUDFLARE_API_TOKEN  --repo SirCollins-Agency/PansoTech-Projects
gh secret set CLOUDFLARE_ACCOUNT_ID --repo SirCollins-Agency/PansoTech-Projects
```

Never commit tokens. Rotate any credential that has been shared outside the secret store.

---

## Repository map

```
Blueprint.md        Strategy, lifecycle, roadmap, metrics
Specs.md            Architecture, routes, data model, deployment, ADRs
Agent-Skills.md     Human + digital agent operating model and skill registry
AGENTS.md           Instructions for coding agents working in this repo
backlog.json        Canonical public backlog (seed)
src/                Astro pages, components, data, content, styles
public/             Static assets, headers, llms.txt, security.txt
wrangler.jsonc      Worker, assets, custom domain
```

Docs are part of the product. If behaviour and documentation disagree, that is a bug.

---

## Publishing a Mirror article

1. Add `src/content/mirror/<kebab-slug>.md`.
2. Use the frontmatter schema in `src/content.config.ts`.
3. Run `npm run build` — malformed frontmatter fails loudly.
4. Open a PR: editorial review by PCCA, technical review by PSTA.
5. Merge; CI deploys.

Full content operations: `Specs.md` §13.

---

## Principles

- **Static, portable, fast.** Plain text in Git; any static host can serve the build.
- **Private by design.** No trackers, no cookies, no database, no public write endpoints.
- **Accessible as a requirement.** WCAG 2.2 AA target; keyboard, contrast, reduced motion.
- **Built to Standard.** Accessibility, documentation, privacy, and maintainability are part of "done".

---

## Licence

- **Code** — MIT (see `LICENSE`).
- **Content and editorial** — CC BY-SA 4.0, attributed to The Panso Platforms Committee.
- **SCLA** — free to adopt with attribution: *"Adopts the Standard for Community Life and Community Agencies (SCLA v0.0.1), originated by The Panso Platforms Committee."*

---

*Conceived and proposed by Fai Collins through PCDA Taraba State Chapter.*
*Love · Lead · Share · Prosper*
