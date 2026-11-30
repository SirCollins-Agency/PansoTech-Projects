# Blueprint — The Panso Portal

**A strategic development lifecycle for `pansoportal.cculture.net`**
The digital home of the Panso existence and the reference implementation of SCLA v0.0.1.

| | |
|---|---|
| **Owner** | The Panso Platforms Committee (TPPC) |
| **Mandate** | PCDA, on behalf of the Panso entities |
| **Proposer** | Fai Collins, through PCDA Taraba State Chapter |
| **Constitution** | v0.0.4 |
| **Standard** | SCLA v0.0.1 |
| **Status** | Launched — 30 November 2026 |
| **Live** | https://pansoportal.cculture.net |
| **Source of record** | https://github.com/SirCollins-Agency/PansoTech-Projects |

---

## 1. Why this portal exists

The Panso existence is held by eight entities and delivered by seven platforms and agencies. Before this portal, that structure lived in a constitution and in the memory of its founders. That is enough to begin, but not enough to endure.

The portal makes the structure **legible, participable, and accountable**:

1. **Legible** — any Panso person, at home or in the diaspora, can understand who the Committee is, what each organ does, and how decisions are made.
2. **Participable** — a person can find a role, propose work, read the public backlog, and attend a demo without asking permission to enter.
3. **Accountable** — the cycle, the backlog, the standard, and the editorial record are published. The community can hold the Committee to what it said.

### The north star

> **A Panso person anywhere can see the Committee's work, understand it, and take part in it within ten minutes of arriving.**

Every design, content, and engineering decision is judged against that sentence.

### What success looks like in twelve months

| Signal | Baseline (launch) | 12-month target |
|---|---|---|
| Panso people who can name a platform or agency | Unknown | ≥ 60% of surveyed members |
| Active Agents across organs | 0 recorded | ≥ 35 |
| Proposals submitted through the public intake | 0 | ≥ 120 |
| Sprints completed with a published demo | 0 | 24 of 26 |
| External communities adopting SCLA | 0 | ≥ 3 |
| Portal median load (4G, cold) | ~0.6 s TTFB | < 1.5 s LCP |
| Accessibility conformance | WCAG 2.2 AA target | Audited AA, no critical issues |

---

## 2. Operating principles

These translate Article 5 of the Constitution into delivery practice.

1. **Service before self.** The portal serves the entities; it is not a monument to the Committee.
2. **Transparency by default.** Publish the process, not only the outcome. Privacy is a documented exception, never a convenience.
3. **Zero-access privacy.** Sensitive community data never enters the public pipeline. The portal is a public building, not a records office.
4. **Build to Standard.** Accessibility, documentation, privacy, and maintainability are part of "done".
5. **Short loops.** Two weeks beats a three-year plan that no one can see.
6. **Craft, not novelty.** Choose boring, portable technology that a small team can maintain for a decade.
7. **Dignity in design.** The visual language should feel royal, calm, and welcoming — never bureaucratic, never ostentatious.
8. **Ubuntu.** No organ succeeds alone; the PCC coordinates, the community witnesses.

---

## 3. People and jobs to be done

| Persona | Job to be done | Portal response |
|---|---|---|
| **Panso member at home** | "Help me understand and join the work." | Clear IA, Join page, public backlog, demo calendar |
| **Diaspora member** | "Let me belong and contribute from a distance." | Remote-first roles, timezone-aware demos, Mirror correspondence |
| **Young Panso person** | "Show me a future I can build here." | Panso Labs, scholarships, technology platform, modern craft |
| **Elder / cultural keeper** | "Make sure our memory is recorded faithfully." | Mirror editorial standards, Elders' counsel, language work |
| **PCDA leader** | "Show me plans, budgets, and evidence." | Governance pages, lifecycle, annual report, standard |
| **Committee Admin / Agent** | "Give me a clear mandate and a way to report." | Organ pages, backlog schema, DoR/DoD, demo ritual |
| **Partner / funder** | "Show me credible stewardship." | Transparent process, SCLA, archived demos, contact routes |
| **Another community** | "Can we borrow this model?" | SCLA page, adoption steps, attribution, templates |
| **Search engine / AI agent** | "What is this, and what is canonical?" | Semantic HTML, JSON-LD, sitemap, RSS, `llms.txt` |

### Non-audiences (explicitly out of scope)

- Confidential casework, health records, household finance, or membership data.
- A social network, chat platform, or marketplace.
- A payment processor. (Donations, when introduced, route through PRMP's chartered process.)

---

## 4. The lifecycle

The Committee runs one lifecycle, at two scales: **the portal** and **the community**.

```
             ┌─────────────────────────────────────────────────────┐
             │                  PUBLIC BACKLOG                     │
             │   propose → triage → commit → build → show → learn  │
             └───────────────┬─────────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        ▼                    ▼                    ▼
   DISCOVER            2-WEEK SPRINT        COMMUNITY DEMO
   Listen, frame,      Pull small, honest   Show the work, archive
   size, decide        commitments          it, collect feedback
        │                    │                    │
        └────────────────────┴─────────┬──────────┘
                                       ▼
                                 RETROSPECTIVE
                                 What worked, what hurt,
                                 what changes — with owners
                                       │
                                       ▼
                              STANDARD REVIEW (annual)
                              Update SCLA, charters, this Blueprint
```

### 4.1 Discovery (continuous, time-boxed to 5 days)

**Trigger:** a proposal, a recurring pain, a PCDA direction, an incident, or an opportunity.
**Owner:** proposing organ; PCC triages.
**Exit artefacts:**

- One-sentence outcome written for a Panso person, not an engineer.
- Named sponsor (Committee Admin) and delivery owner.
- Privacy note: does this touch community data? If yes, stop and route to PRMP/PSTA review.
- Rough size (S/M/L) and a demo idea.

**Gate:** the PCC accepts, defers, or declines in writing. Declines include a reason and a route to appeal.

### 4.2 Sprint (14 days, fixed)

**Cadence:** 14 days, Wednesday to Tuesday, to keep demos on a weekday evening.
**Ceremonies:**

| Ritual | When | Who | Output |
|---|---|---|---|
| Sprint planning | Day 1 | Organ + PCC delegate | Sprint goal, committed items |
| Weekly stand-up | Day 4 & 11 | Organ | Blockers, help needed |
| Community demo | Day 14 | All, PCDA as of right | Recording, release notes |
| Retrospective | Day 14 or 15 | Organ | Actions with owners |

**Rules:**

- Commitment is small enough to finish without heroics.
- Scope may shrink; the quality bar may not.
- Every item is either **done and demonstrated** or **returned to the backlog with a note**. No silent carry-over.
- Work that cannot be demonstrated is not yet work.

### 4.3 Community demo

- Public by default; recording archived on the portal or repository.
- PCDA Members attend as of right; Friends and Guests by invitation.
- Format: 2 minutes of context, 5 minutes of demonstration, 3 minutes of questions.
- A written release note accompanies every demo, including what did **not** ship.

### 4.4 Retrospective

- Blameless, not consequence-free: every lesson gets an owner and a backlog item.
- One improvement per cycle is enough. Three is usually theatre.
- Themes are reported to the PCC monthly.

### 4.5 Annual standard review

At the AGM, the Committee reviews the Constitution, SCLA, organ charters, the portal, and this Blueprint. Amendments are published for at least 14 days before adoption (Article 6.2).

---

## 5. Backlog standard

The canonical backlog is `backlog.json` in the repository, rendered at `/lifecycle`.

Every item carries:

```json
{
  "id": "TPPC-000",
  "title": "One-sentence outcome",
  "organ": "PSTP",
  "type": "feature | content | governance | operations | incident",
  "status": "proposed | ready | committed | in_progress | in_review | done | declined",
  "priority": "P0 | P1 | P2 | P3",
  "points": 3,
  "sprint": "2026-S01",
  "owner": "Named person",
  "privacy": "public | internal | restricted",
  "demo": "How completion will be shown",
  "created": "2026-11-30",
  "updated": "2026-11-30"
}
```

**Invariants**

- `privacy != "public"` ⇒ the item never appears on the portal.
- `status == "done"` ⇒ evidence link and demo reference exist.
- `priority == "P0"` ⇒ a named owner responds within 24 hours.
- One item, one owner. Shared ownership is unowned work.

---

## 6. Information architecture

```
/                          Home — identity, existence, organs, Mirror, cycle, standard
/about                     Nature, origin, structure, culture
/constitution              Full text, v0.0.4, anchored by article
/platforms                 All seven organs
/platforms/[slug]          Mandate, responsibilities, units, reporting, related organs
/mirror                    Magazine index, Vol. 1
/mirror/[slug]             Article, author, related reading
/lifecycle                 Public backlog, sprint, DoR/DoD, rituals
/standards                 SCLA v0.0.1, adoption, attribution
/join                      Roles, proposals, FAQ, contact
/404                       A graceful return
/rss.xml, /sitemap.xml, /robots.txt, /llms.txt, /.well-known/security.txt
```

**Navigation rule:** no more than five primary destinations. Everything else is reachable within two clicks. The Mirror is a destination, not a blog.

---

## 7. Design language

The portal should feel like a **royal letterhead, not a government form**.

| Element | Decision |
|---|---|
| Mood | Dignified, warm, editorial, quietly confident |
| Palette | Ink `#0B0912`, Royal `#221A4C`, Gold `#D8B25C`, Ivory `#F7F2E6` |
| Type | Fraunces (display serif) + Inter (interface sans), self-hosted |
| Motif | Woven line texture; an eight-point star of two interlaced lozenges (the eight entities, held together); a circular seal that carries it |
| Photography | People-first, consented, captioned with names — never decorative stock |
| Motion | Restrained: 200–700 ms, honour `prefers-reduced-motion` |
| Density | Generous margins, short measures (max ~46rem for prose) |
| Tone | Plain, humane, specific. No jargon, no hype, no exclamation marks |

**Copy rules**

- Lead with the person, not the org chart.
- Prefer verbs to abstractions: "publish the backlog", not "enhance transparency".
- Every page answers: what is this, who is it for, what do I do next?
- Never claim an outcome the community cannot verify.

---

## 8. Roadmap

### Phase 0 — Foundation (delivered, 30 November 2026)

- [x] Portal live at `pansoportal.cculture.net` over HTTPS.
- [x] Constitution, organ pages, Mirror Vol. 1, lifecycle, SCLA, Join.
- [x] Static, edge-hosted, accessible, security headers, RSS, sitemap, `llms.txt`.
- [x] Repository, CI/CD, deployment runbook, backlog seed.

### Phase 1 — Belonging (days 1–30)

- [ ] Appoint the first Committee Admins and publish their names.
- [ ] Publish each organ's one-page service charter.
- [ ] Run Sprint 02 and Sprint 03 with archived demos.
- [ ] Open proposal intake (GitHub issue form + email fallback).
- [ ] Publish the demo calendar for the next quarter.
- [ ] Add real editorial photography and contributor bios to the Mirror.
- [ ] First accessibility audit with a Panso user panel.

### Phase 2 — Participation (days 31–90)

- [ ] Membership directory (private, opt-in; PSTA + PRMP charter).
- [ ] Mirror Vol. 2 with at least six community correspondents.
- [ ] Panso Labs briefs 01–03, each with a demo and a decision.
- [ ] Scholarship cycle 1 published end-to-end with anonymised outcomes.
- [ ] SCLA adoption kit (templates, checklist, example backlog).
- [ ] Diaspora chapter pilot with two timezone-friendly demo slots.

### Phase 3 — Durability (months 4–12)

- [ ] Annual general report and Mirror annual print edition.
- [ ] Independent review of SCLA v0.0.2.
- [ ] Multi-language pilot (Panso language materials, Hausa/English interface notes).
- [ ] Succession plan: every system has two named maintainers.
- [ ] Cost and carbon review; keep the portal under USD 5/month at current scale.

---

## 9. Governance and decision rights

| Decision | Recommends | Decides | Consulted | Informed |
|---|---|---|---|---|
| Portal roadmap | PSTP | PCC | Organs | Community |
| New organ charter | PCC | PCDA leadership | Elders | Community |
| Standard amendment | Standards WG | PCDA leadership + PCC consent | Adopters | Public |
| Sensitive data use | PRMP + PSTA | PCDA leadership | Elders | Affected persons |
| Editorial line | PCCA editor | Committee Admin, PCCA | Elders | Community |
| Incident response | PSTA | Committee Coordinator | PCC | Affected persons |

**Conflict resolution** follows Article 5.4: peer mediation → Committee Admin → PCC → Panso Elders → PCDA leadership. No matter leaves the community without the parties' consent.

---

## 10. Measurement

### Delivery health (monthly)

- Sprint completion rate (committed vs demonstrated).
- Cycle time (proposal → demo).
- Carry-over rate; unplanned work ratio.
- Number of items blocked > 7 days.

### Trust health (quarterly)

- Demo attendance by PCDA Members.
- Proposal response time (target: 7 days).
- Share of decisions with a published rationale.
- Corrections published in the Mirror (a healthy number is not zero).

### Experience health (quarterly)

- Median LCP on 4G, p75.
- Accessibility issues opened vs closed.
- Search success: queries with no click.
- Top five unanswered questions from the Join page.

**Anti-metrics:** page views, follower counts, and time-on-site are not goals. Attention is not the product; participation is.

---

## 11. Sustainability

**Technical.** Static output, no database, no server to patch. Content is plain Markdown + typed data. The build runs on any Node 22+ machine. If Cloudflare disappeared tomorrow, `dist/` deploys to any static host unchanged.

**Financial.** Edge hosting at community scale is effectively free; the domain is the main recurring cost. No per-seat SaaS in the critical path.

**Human.** Two maintainers per system. Documentation lives beside the code. A new contributor can ship a Mirror article in under an hour using the guide in `Specs.md`.

**Cultural.** The Mirror is designed for print as well as screen. Every digital artefact has a plain-text ancestor in the repository, so it survives tool churn.

**Ethical.** No third-party analytics by default, no ad tech, no tracking pixels. Fonts self-hosted. If measurement is added, it must be aggregate, privacy-preserving, and disclosed.

---

## 12. Risks and mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Portal launches but no one owns content | High | High | Name two editors; quarterly Mirror plan; editorial backlog |
| Organs diverge from the public backlog | Medium | High | PCC monthly audit; demo requires a backlog reference |
| Sensitive data leaks into public content | Low | Severe | Privacy field, review gate, PSTA content checklist, no public forms |
| Single-maintainer dependency | Medium | High | Two maintainers per system; runbook; documented deploy |
| Credential exposure | Medium | Severe | Secrets in GitHub/Cloudflare only; rotate on any suspicion; no tokens in repo |
| Over-design slows publishing | Medium | Medium | Markdown-first; components limited; ship on cadence |
| Diaspora participation stalls | Medium | Medium | Timezone-aware demos; remote roles; named diaspora correspondent |
| Standard is adopted but not practised | Medium | Medium | Publish evidence; annual review; SCLA checklist |
| Hosting or DNS outage | Low | Medium | Static artefact is portable; DNS documented; status page in Phase 2 |

---

## 13. Launch definition of done

- [x] HTTPS live on the custom domain, HSTS-compatible, security headers verified.
- [x] All primary routes render, no console errors, no horizontal overflow at 360 px.
- [x] Lighthouse targets: Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- [x] RSS, sitemap, robots, `llms.txt`, security.txt published.
- [x] CI builds every push; production deploys from `main`.
- [x] Secrets stored in GitHub Actions and Cloudflare, never in the repository.
- [x] Constitution and SCLA rendered accurately with version labels.
- [x] Two named maintainers recorded (to be confirmed by PCC at Sprint 01 demo).

---

*This Blueprint is a living document. Propose changes through the public backlog. It is reviewed annually with the Constitution and SCLA.*

*Adopted by The Panso Platforms Committee · 30 November 2026*
