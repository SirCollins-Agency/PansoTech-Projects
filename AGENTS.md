# AGENTS.md — Working in The Panso Portal

Instructions for coding agents and human contributors. Read this before changing anything.

## The project

A static Astro + Tailwind portal for The Panso Platforms Committee, deployed to Cloudflare at `pansoportal.cculture.net`. Content lives in Markdown and typed data. There is no database, no auth, and no runtime server logic.

## Commands

```bash
npm ci              # install exactly
npm run dev         # local dev on :4321
npm run build       # must pass before any handoff
npm run preview     # serve dist/
npx wrangler deploy # production (humans only, CI preferred)
```

## Non-negotiables

1. **Never commit secrets.** No tokens, account IDs with edit scope, or `.env` values. `.env*` and `.dev.vars` are ignored.
2. **Never put personal or community data in the repo.** Health, finance, casework, membership records: not here. The portal is public.
3. **Do not merge to `main` or deploy** unless the human owner explicitly asks. Produce a diff and evidence instead.
4. **Do not change DNS, custom domains, or Cloudflare account settings** without explicit approval.
5. **Preserve the design system.** Use the tokens and components in `src/styles/global.css` and `src/components/`. No one-off colours, fonts, or spacing scales.
6. **Smallest diff.** No unrelated reformatting, renames, or dependency additions.
7. **Copy voice:** plain, humane, specific, dignified. No hype, no exclamation marks, no corporate filler.

## Where things live

| Need | File |
|---|---|
| Site name, email, versions, nav | `src/data/site.ts` |
| Platforms and agencies | `src/data/organs.ts` |
| Eight Panso entities | `src/data/entities.ts` |
| Sprint, phases, DoR/DoD | `src/data/lifecycle.ts` |
| Article schema | `src/content.config.ts` |
| Articles | `src/content/mirror/*.md` |
| Design tokens and components | `src/styles/global.css` |
| Components | `src/components/` |
| Routes | `src/pages/` |
| Security headers | `public/_headers` |
| Deployment | `wrangler.jsonc`, `.github/workflows/` |

## Definition of done for a change

- [ ] `npm run build` passes.
- [ ] No console errors; no horizontal overflow at 360 px.
- [ ] Keyboard focus visible; new interactive elements are reachable.
- [ ] No secret or personal data in the diff.
- [ ] New route added to `src/pages/sitemap.xml.ts`.
- [ ] Docs updated if behaviour changed.
- [ ] Handoff names the human owner and what they must check.

## Delegation contract

Every agent task should state: outcome, human owner, scope, constraints, evidence, stop conditions, handoff. See `Agent-Skills.md` §4.2.

Stop and ask if: a credential appears, the change would publish personal data, or a dependency/config change is required.

## Verification snippets

```bash
# Build and inspect output
npm run build && du -sh dist

# Confirm security headers on the live domain
curl -sI https://pansoportal.cculture.net/ | grep -iE "content-security|x-frame|referrer|permissions"

# Check every route
for p in / /about /constitution /platforms /mirror /lifecycle /standards /join /rss.xml /sitemap.xml; do
  printf "%s " "$p"; curl -s -o /dev/null -w "%{http_code}\n" "https://pansoportal.cculture.net$p";
done
```
