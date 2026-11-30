# Agent Skills — The Panso Portal

**The operating model for the people and digital agents who build, publish, and maintain `pansoportal.cculture.net`.**
Version 1.0 · 30 November 2026 · Owned by PSTP / PSTA · Reviewed annually

---

## 1. Two kinds of agent, one standard

The Constitution uses **Agent** for a human member of a platform or agency. This document adds a second, clearly distinguished category:

| | **Committee Agent** (human) | **Digital Agent** (AI collaborator) |
|---|---|---|
| **Definition** | A person nominated and confirmed by PCDA leadership to execute an organ's work. | A configured AI collaborator that performs bounded tasks under a named human owner. |
| **Authority** | Holds the mandate of the organ; may decide within charter. | Holds no authority. Proposes, drafts, checks, and executes only when a human approves. |
| **Accountability** | Accountable to the Committee Admin and PCDA. | Accountable to its named human owner, who is accountable in turn. |
| **Membership** | Recorded as a Committee Agent. | Never a member; access is time-boxed and least-privilege. |
| **Output** | Work in the public backlog with their name on it. | Drafts, diffs, checks, and pull requests attributed to the human owner. |

**The non-negotiable rule:** a digital agent may not publish, spend, delete, merge to `main`, or contact the public without a human owner's explicit approval. "The agent did it" is never an acceptable explanation.

---

## 2. Skill model

Skills are grouped into **domains**. Each skill has a level, evidence, and a clear boundary.

### 2.1 Levels

| Level | Name | Evidence required |
|---|---|---|
| **L1** | Aware | Can explain the skill and its boundaries. |
| **L2** | Assisted | Performs with a checklist and review. |
| **L3** | Independent | Performs alone; work passes review without rework. |
| **L4** | Steward | Teaches others, maintains the checklist, owns the failure mode. |

A committee needs at least one L4 in every domain that touches public trust, and two named people for every critical system (bus factor ≥ 2).

### 2.2 Domains

| Domain | What it covers | Minimum coverage |
|---|---|---|
| **Editorial** | Reporting, interviewing, captions, consent, corrections | 2 × L3, 1 × L4 |
| **Design** | Tokens, typography, layout, accessibility of visuals | 1 × L4 |
| **Engineering** | Astro, CSS, content schemas, build, deploy | 2 × L3, 1 × L4 |
| **Accessibility** | WCAG 2.2 AA, assistive-tech testing, plain language | 1 × L3 (external reviewer welcome) |
| **Privacy & Security** | Data classification, secrets, incident response | 1 × L4 |
| **Governance** | Backlog discipline, demos, minutes, amendments | 2 × L3 |
| **Community** | Welcome, translation, diaspora liaison, moderation | 2 × L3 |
| **Standards** | SCLA interpretation, adoption support, audit | 1 × L4 |

---

## 3. Role profiles

Each profile is a bundle of skills, permissions, and handoffs. A person may hold more than one; a digital agent is configured to one profile at a time.

### 3.1 Portal Steward (Engineering L4)

**Mission:** keep the portal correct, fast, accessible, and deployable.

**Skills**

- Astro pages, layouts, and content collections
- Tailwind v4 tokens and component patterns
- TypeScript data modelling and Zod schemas
- Git hygiene: small commits, descriptive messages, no secrets
- Cloudflare Workers static assets, `wrangler`, custom domains
- Performance and accessibility budgets (Specs §8–9)

**Owns:** build health, deploy pipeline, dependency upgrades, rollback.

**Done when:** CI is green, budgets hold, headers verified, two maintainers can deploy.

**Hands off to:** Content Editor (draft review), Privacy Officer (any data change), Release Captain (demo).

---

### 3.2 Content Editor (Editorial L3)

**Mission:** publish the Panso existence honestly, on cadence, in the community's voice.

**Skills**

- Interviewing and note-taking with consent
- Frontmatter discipline (title, dek, category, author, date, reading time, cover)
- Captions that name people accurately
- Corrections: publish, date, and link the correction
- Plain-language editing; read-aloud review
- Print adaptation (Mirror annual edition)

**Boundaries:** may publish to `main` only after a second reader; may not alter the Constitution, SCLA, or governance copy.

**Checklist**

- [ ] Claim is attributable, not inferred.
- [ ] Names spelled as the person spells them.
- [ ] Consent recorded for photographs and personal stories.
- [ ] No sensitive data (health, finance, casework).
- [ ] Title and dek make sense without the article.
- [ ] Reading time is honest.

---

### 3.3 Design Engineer (Design L4 / Engineering L3)

**Mission:** keep the portal beautiful, legible, and consistent without slowing publishing.

**Skills**

- Token discipline: no one-off colours or fonts
- Responsive layout at 360, 768, 1280, 1440
- Contrast checking for every new pairing
- Component reuse over page-specific CSS
- Motion restraint; `prefers-reduced-motion`
- SVG craft: `aria-hidden`, no baked text, sensible viewBox

**Rule:** a new visual pattern requires a reason, a reusable component, and a note in the design log. Decoration never competes with the reading.

---

### 3.4 Release Captain (Governance L3)

**Mission:** make every sprint demonstrable and every demo honest.

**Skills**

- Backlog grooming and Definition of Ready
- Sprint facilitation; protecting the quality bar
- Demo scripting: 2 min context, 5 min show, 3 min questions
- Release notes that include what did not ship
- Retro facilitation; one improvement per cycle

**Cadence:** Wednesday sprint start, Tuesday demo, same-week retro.

---

### 3.5 Privacy & Security Officer (Privacy L4)

**Mission:** keep community data out of public systems and credentials out of the repository.

**Skills**

- Data classification: public / internal / restricted
- Threat modelling for static sites and CI
- Secret handling: GitHub Actions, Cloudflare, rotation
- Incident response: contain, assess, disclose, learn
- Vendor review: no tracker without a documented decision

**Hard gates**

- Any backlog item with `privacy != "public"` is blocked from the portal.
- Any new third-party script requires a written DPIA-style note.
- Any exposed credential triggers rotation within 24 hours and a post-incident note.

**Incident script (first 60 minutes)**

1. Revoke/rotate the credential.
2. Identify exposure window and affected systems.
3. Remove public exposure; preserve logs.
4. Notify the Committee Coordinator and PSTA lead.
5. Decide disclosure; publish a short, factual note.
6. Add a prevention item to the backlog.

---

### 3.6 Community Liaison (Community L3)

**Mission:** make the portal welcoming to a first-time Panso visitor, especially in the diaspora.

**Skills**

- Welcome correspondence within 3 working days
- Routing offers to the right Committee Admin
- Timezone-aware scheduling
- Translation coordination
- Moderation of community spaces per the Moderators' guidance

**Signal to watch:** unanswered questions on `/join` are content bugs. Log them.

---

### 3.7 Standards Auditor (Standards L4)

**Mission:** test whether the Committee actually practises SCLA, not merely publishes it.

**Skills**

- Evidence-based audit against the four commitments
- Interviewing Agents and PCDA Members
- Writing findings without blame
- Recommending amendments with rationale
- Supporting external adopters

**Audit questions**

1. Can every active organ name its mandate and mandate-holder?
2. Is all non-restricted work visible in one backlog?
3. Did the last cycle include a demo and a retro with owners?
4. Is "done" defined before work starts, including accessibility and privacy?

---

## 4. Digital agent registry

Digital agents are configured with a **profile**, a **scope**, and a **stop condition**. They run in the repository or in an approved tool; they never receive production secrets they do not need.

| Agent | Profile | Allowed actions | Must stop and ask |
|---|---|---|---|
| **Mirror Draftsmith** | Content Editor (assisted) | Draft Markdown, suggest titles, check frontmatter, flag missing consent | Publishing, naming a private person, quoting without a source |
| **Frontend Steward** | Portal Steward (assisted) | Edit components, run build, propose diffs, fix a11y issues | Merging to `main`, changing DNS, adding a dependency |
| **Release Scribe** | Release Captain (assisted) | Draft release notes and retro summaries from the backlog | Declaring an item done without evidence |
| **Accessibility Examiner** | Accessibility (assisted) | Run audits, produce issue lists, suggest fixes | Claiming conformance without a human review |
| **Privacy Sentinel** | Privacy Officer (assisted) | Scan diffs for secrets/PII, check data classification | Rotating credentials without the owner present |
| **Standards Reader** | Standards Auditor (assisted) | Summarise evidence, draft findings | Publishing an audit or contacting adopters |

### 4.1 Universal agent rules

1. **Read before writing.** Inspect the file, the data, and the existing pattern.
2. **Smallest diff.** Do not reformat unrelated code.
3. **No secrets in output.** If a secret appears, stop, redact, and report.
4. **No invented facts.** Quote sources or mark the gap.
5. **No silent destructive action.** Deleting content, rotating keys, or changing DNS requires a human.
6. **Build before claiming.** `npm run build` must pass; a screenshot or URL is evidence.
7. **Name the owner.** Every agent-produced change carries the human owner in the PR.
8. **Leave the checklist better.** If a failure mode repeats, add it to this document.

### 4.2 Agent prompt contract

Every delegation includes:

```yaml
task: <one-sentence outcome>
owner: <named human>
profile: <role profile>
scope: <files or routes>
constraints:
  - do not touch secrets, DNS, or production config
  - preserve existing design tokens and copy voice
evidence: <build, screenshot, diff, or URL>
stop_if:
  - a credential is exposed
  - the change would publish personal data
  - the build cannot be made green without a dependency change
handoff: <who reviews, and what they must check>
```

If a request cannot be expressed with this contract, it is not ready to delegate.

---

## 5. Skill matrix (launch team)

Replace names at the Sprint 01 demo. `●` = L4 steward, `◐` = L3 independent, `○` = L2 assisted.

| Skill | PSTA lead | Editor | Design | Privacy | Governance | Community |
|---|---|---|---|---|---|---|
| Astro / content collections | ● | ○ | ○ | | | |
| Tailwind tokens & components | ● | | ● | | | |
| Editorial writing & consent | | ● | | | | ◐ |
| Accessibility testing | ◐ | ○ | ◐ | | | ○ |
| Privacy classification | ◐ | ○ | | ● | | |
| Secrets & incident response | ◐ | | | ● | | |
| Backlog & demo facilitation | ○ | | | | ● | ◐ |
| SCLA interpretation | ◐ | | | | ◐ | |
| Community welcome | | ○ | | | | ● |
| Deployment & rollback | ● | | | ○ | | |

**Coverage gaps to close in Phase 1:** a second L4 in Engineering; an external accessibility reviewer; a named diaspora correspondent.

---

## 6. Onboarding a new agent

### Human Committee Agent (first two weeks)

1. **Welcome** — Orientation Agency intake; name, household (if offered), reason for coming.
2. **Read** — Constitution (all), Blueprint §1–5, Specs §11, this document §1–4.
3. **Shadow** — attend one stand-up and one demo without a task.
4. **First item** — a small, real backlog item with a named buddy.
5. **Demo** — present the item at the next community demo.
6. **Record** — add to the organ roster, note skills and levels, agree a review date.

### Digital Agent (first hour)

1. Read `AGENTS.md`, `Specs.md`, and this document.
2. Confirm profile and scope with the human owner.
3. Run the build; confirm a clean baseline.
4. Make one small, reversible change; show the diff.
5. Agree the stop conditions and the handoff.
6. Log the configuration (tool, model, scope, owner) in the organ's notes.

---

## 7. Quality gates

A change is ready when all applicable gates pass.

| Gate | Owner | Evidence |
|---|---|---|
| **Editorial** | Editor | Second reader; consent; no sensitive data |
| **Technical** | Steward | `npm run build`; no console errors; budgets hold |
| **Accessibility** | Design/A11y | Keyboard pass; contrast; reduced motion |
| **Privacy** | Privacy Officer | Classification; no PII in diff; no new tracker |
| **Governance** | Release Captain | Backlog reference; demo plan; release note |
| **Standard** | Standards Auditor | One of the four SCLA commitments advanced or maintained |

---

## 8. Skill-building plan

| Quarter | Focus | Evidence |
|---|---|---|
| Q1 | Two maintainers can deploy; editors can publish without engineering | Two successful deploys by different people; three articles shipped |
| Q2 | Accessibility and privacy competence in-house | Audit completed; incident tabletop run |
| Q3 | Standards support for external adopters | One adoption clinic; SCLA kit published |
| Q4 | Teaching and succession | Each L4 has trained an L3; runbooks current |

**Practice, not certificates.** A skill is proven by a shipped artefact and a person who can maintain it, not by a badge.

---

## 9. Anti-patterns

- **The hero merge.** One person ships alone at midnight. Fix the plan, not the hero.
- **The invisible decision.** A choice made in a private chat with no backlog item.
- **The permanent pilot.** Work that never reaches a demo.
- **The decorative standard.** Publishing SCLA without practising it.
- **The agent alibi.** Blaming an AI for a human-approved change.
- **The data creep.** "Just this once" adding personal data to a public page.
- **The redesign.** Changing the look to avoid the harder editorial work.

---

## 10. Ready-to-use skill definitions

The following blocks are written to be pasted into an agent configuration. They are deliberately narrow.

### 10.1 `mirror-editor`

```yaml
name: mirror-editor
description: Draft and review Panso Mirror articles in the repository's voice and schema.
triggers:
  - "draft an article about <topic>"
  - "review this Markdown for the Mirror"
inputs: [topic, sources, author, category]
steps:
  - Read src/content.config.ts and one published article for pattern.
  - Draft frontmatter exactly to schema; date ISO; readingTime honest.
  - Write 500–800 words; short paragraphs; one pull quote maximum.
  - Add a consent/source note for every named person.
  - Run npm run build; fix schema errors only.
outputs: [new Markdown file, build result, list of unverified claims]
stop_if: [named private person, medical/financial detail, no source for a factual claim]
```

### 10.2 `portal-steward`

```yaml
name: portal-steward
description: Maintain the Astro portal within its design system and budgets.
triggers:
  - "fix <page/component>"
  - "add a route for <thing>"
inputs: [goal, affected routes]
steps:
  - Read Specs.md §5–9 and the nearest existing pattern.
  - Make the smallest change; reuse tokens and components.
  - Run npm run build; verify no console errors and no horizontal overflow at 360px.
  - Update sitemap if a route is added.
outputs: [diff, build result, verification notes]
stop_if: [dependency change, DNS/config change, secret in diff, design token change]
```

### 10.3 `privacy-sentinel`

```yaml
name: privacy-sentinel
description: Check changes for personal data, secrets, and third-party requests.
triggers: ["pre-merge review", "new content or integration"]
steps:
  - Scan the diff for tokens, emails beyond the public contact, phone numbers, health/finance data.
  - Check for new external scripts, fonts, images, or analytics.
  - Confirm backlog privacy field is public for anything rendered.
  - Report findings with file and line; propose redaction.
outputs: [pass/fail, findings, redaction suggestions]
stop_if: [credential found, restricted data found]
```

### 10.4 `release-scribe`

```yaml
name: release-scribe
description: Turn a sprint's backlog into honest release notes and a retro draft.
triggers: ["end of sprint", "demo preparation"]
steps:
  - Read backlog.json for the sprint.
  - List demonstrated items with evidence links; list what did not ship and why.
  - Draft 150–250 words in plain language; no hype.
  - Draft three retro prompts with observed facts, not blame.
outputs: [release note, retro draft]
stop_if: [item marked done without evidence]
```

### 10.5 `standards-reader`

```yaml
name: standards-reader
description: Assess evidence against the four SCLA commitments.
triggers: ["quarterly audit", "adoption request"]
steps:
  - Gather charters, backlog, demo records, and DoR/DoD.
  - Score each commitment: evidenced / partial / absent.
  - Write findings with links; separate fact from recommendation.
  - Propose one amendment or one practice change.
outputs: [audit draft, evidence table, recommendations]
stop_if: [request to publish an audit, request to certify an external community]
```

---

*Agent-Skills v1.0 · Owned by PSTP/PSTA · Every digital agent has a named human owner. Every skill is proven by shipped work.*
