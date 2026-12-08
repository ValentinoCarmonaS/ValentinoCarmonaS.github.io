# Implementation Plan: Engineering Profile, Education, and Contact Sections

**Branch**: `002-profile-education-contact` | **Date**: 2026-12-08 | **Spec**: [spec.md](spec.md)  
**Input**: Feature specification from `specs/002-profile-education-contact/spec.md` (`US-R1-02`, `US-R1-03`, `US-R1-04`, Release R1 · Activities `A02`, `A06` · Scope: `F02` evidence foundation, Transparency `Es / No Es / Hace / No Hace`, resolution of `DEP-03`)  
**Research Basis**: [research.md](research.md)

---

## Summary

Implement the three remaining Release R1 Home sections (`#profile`, `#education`, and `#contact`) inside `<main id="main-content">` in exact User Story Map (USM) sequence immediately after `#about` and before `#footer`, synchronize `#footer`'s read-only `Portfolio Status` map to 5 `Currently Available` / 3 `In Development`, and update project traceability and documentation (`docs/producto/PORTFOLIO_TRACEABILITY.md`, `docs/producto/evidencia-y-reglas.md`, `README.md`) covering strictly `FR-001`–`FR-017` and `SC-001`–`SC-007`.

Technically, the plan introduces three modular Vanilla CSS stylesheets (`css/profile.css`, `css/education.css`, `css/contact.css`) consuming existing centralized tokens in `css/tokens.css` (zero new color tokens, zero frameworks/bundlers) and one progressive-enhancement Vanilla JS module (`js/contact.js`) for one-click email copying (`navigator.clipboard.writeText`, `~2.5s` auto-reset timer with clean rapid-activation restart, persistent `aria-live="polite"` status region, and direct graceful manual-copy fallback without deprecated `document.execCommand`). `Engineering Profile` uses a two-layer **Backend Layer-Cake Bento** architecture (`Backend & APIs` full-width crown + `50/50` `Databases` & `Languages` cards with side-by-side non-color-only `Project Experience` vs. `Academic Familiarity` split + 3-column `Supporting Depth` foundation), while `Education` and `Contact` use asymmetric two-column layouts (`~60fr / 40fr`) adhering strictly to `.agents/skills/shadcn/SKILL.md` and WCAG 2.2 AA.

---

## Technical Context

**Language/Version**: HTML5, Vanilla CSS (CSS Custom Properties, Grid, Flexbox), Vanilla JavaScript (ES5/ES6 browser-native IIFE)  
**Primary Dependencies**: Zero runtime frameworks, zero UI libraries, zero build tools; Google Fonts already loaded in `index.html` (`Geist` weights `300;400;500;600` and `DM Mono` weights `300;400;500`)  
**Storage**: Static repository files only (`index.html`, `css/*.css`, `js/*.js`, `docs/producto/*.md`, `README.md`); zero database or server-side persistence  
**Testing**: Deterministic PowerShell static scans (inventory, anti-hype, token compliance, link safety) + browser/Playwright verification across desktop (`1280px`, `1440px`, `1920px`), tablet (`768px`, `900px`), and mobile (`360px`, `390px`, `680px`) viewports, clipboard-enabled / rapid-click / clipboard-denied automated tests, WCAG 2.2 AA contrast & keyboard/AT audit, and documentation sync checks (documented in [quickstart.md](quickstart.md))  
**Target Platform**: Static web hosting on GitHub Pages (`main` / root with `.nojekyll`) at `https://valentinocarmonas.github.io/`, evergreen desktop and mobile browsers  
**Project Type**: Dependency-free static web application (single-page Release R1 Home + future multi-page case studies in Releases R2–R3)  
**Performance Goals**: `Engineering Profile` stack & tier comprehension in `< 45 seconds` (`SC-001`), `Contact` logistics comprehension in `< 20 seconds` (`SC-004`), immediate quick-copy feedback with clean `~2.5s` auto-reset (`SC-005`), zero console errors, zero `404` requests (`SC-007`)  
**Constraints**: Strict adherence to `.specify/memory/constitution.md` v1.0.0 (`EVIDENCE_FIRST`, `OWNERSHIP_FIRST`, `NO_HYPE`, `NO_FAKE_METRICS`, `CI`-only labeling, zero retroactive SDD attribution, English-only website UI, neutral professional Spanish under `docs/producto/`), `.agents/skills/shadcn/SKILL.md`, WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3:1` interactive UI boundaries, non-color-only differentiation, keyboard/focus-visible, `>= 44x44px` mobile touch targets, `prefers-reduced-motion`, `aria-live`), zero horizontal overflow, and strict `SPEC-02` scope exclusions  
**Scale/Scope**: 1 updated entry point (`index.html`), 3 new modular CSS files (`css/profile.css`, `css/education.css`, `css/contact.css`), 1 new Vanilla JS module (`js/contact.js`), 0 modifications to `css/tokens.css`/`css/base.css`/`js/scroll-reveal.js`, and 3 synchronized documentation files (`docs/producto/PORTFOLIO_TRACEABILITY.md`, `docs/producto/evidencia-y-reglas.md`, `README.md`)

---

## Constitution Check

*GATE: Evaluated before Phase 0 research and re-evaluated post-Phase 1 design against `.specify/memory/constitution.md` v1.0.0.*

| Constitutional Principle / Constraint | Pre-Research Status | Post-Design Status | Plan Compliance Evidence |
|---|---|---|---|
| **I. Verifiability & Truthfulness** (`EVIDENCE_FIRST`, `NO_HYPE`, `NO_FAKE_METRICS`) | PASS | PASS | `Engineering Profile` uses strictly the verified curated inventory (`FR-002`) with zero skill bars or arbitrary proficiency ratings (`FR-004`), `CI`-only labeling (`GitHub Actions (CI)`), and factual one-sentence judgment statements free of hype adjectives. `Education` states `2022 – Present · In progress` at FIUBA/UBA and factual observable `English` usage with zero CEFR claims (`FR-007`–`FR-009`). |
| **II. Explicit Authorship & Ownership** (`OWNERSHIP_FIRST` / `F04`) | PASS | PASS | No team-project deliverables are misattributed; `Engineering Profile` defers project-level citations and case-study cross-links to `US-R3-07` (`FR-005`). |
| **III. Spec-Driven Development with Human-in-the-Loop** (`F03`, Anti-Vibe-Coding) | PASS | PASS | Executes sequentially after `SPEC-01` closure (`docs/producto/cronograma-producto.md`). All architectural, layout, header, token, and clipboard fallback decisions were explicitly resolved with the repository owner via `/grill-me` (including live interactive layout comparison) prior to writing `plan.md`. |
| **IV. Dependency-Free Static Architecture & Layered Navigation** | PASS | PASS | Strictly `HTML5`, `Vanilla CSS`, and `Vanilla JavaScript`; zero frameworks, Tailwind, bundlers, or third-party form services. `Contact` operates natively via static email display, Clipboard API + manual fallback, `mailto:`, and LinkedIn (`FR-011`, `FR-012`). English-only UI (`FR-016`). |
| **V. Accessibility, Responsiveness & Shadcn Dark Visual System** | PASS | PASS | Strictly consumes existing `css/tokens.css` variables via `var()` (zero new color tokens, zero stray literals), applies `6px` (`--radius-md`) panels / `4px` (`--radius-sm`) tags & buttons / `1px` hairlines / `Geist` + `DM Mono`, enforces measured WCAG 2.2 AA contrast (`>= 5.52:1` on all readable text and interactive borders, avoiding the `4.17:1` `--color-text-secondary` on `--color-bg-muted` trap), guarantees non-color-only tier differentiation, keyboard/focus-visible, `aria-live="polite"`, `>= 44x44px` hit targets, `prefers-reduced-motion`, and zero horizontal overflow (`FR-017`). |
| **VI. Continuous Traceability & Incremental Evolution** | PASS | PASS | Explicitly plans synchronization of `#footer` (`5` available / `3` in development), `docs/producto/PORTFOLIO_TRACEABILITY.md` (`DEP-03` resolved, section design tables, deferred `Documentation UI with Persistent Sidebar Navigation`), `docs/producto/evidencia-y-reglas.md` (`Spec Kit` added to `Tooling & Testing`), and `README.md` (`FR-014`, `FR-015`). |
| **Role Positioning & Skill-Tier Honesty** | PASS | PASS | Two-tier Backend-centered hierarchy positions Valentino strictly as Early Career Backend Software Engineer + AI-assisted SDD. `Go`, `C/C++`, `Smalltalk`, `Assembly`, `Neo4j`, and `Cassandra` are explicitly segregated under `Academic Familiarity` (`FR-003`). |
| **Mandatory Quality Gates (5 DoD Gates)** | PASS | PASS | All five constitutional quality gates are mapped into runnable checks in [quickstart.md](quickstart.md). |

**Gate Decision**: **PASS** (zero unjustified violations; Complexity Tracking table empty).

---

## Project Structure

### Documentation (this feature)

```text
specs/002-profile-education-contact/
├── spec.md              # Approved functional specification (FR-001..FR-017, SC-001..SC-007)
├── checklists/
│   └── requirements.md  # Specification quality validation checklist (16/16 passed)
├── research.md          # Phase 0 output: baseline audit, measured WCAG math, resolved decisions
├── plan.md              # This file: Phase 1 technical implementation plan (/speckit-plan)
└── quickstart.md        # Phase 1 output: end-to-end acceptance, clipboard & WCAG QA protocol
```

*Note on omitted Phase 1 artifacts*: `data-model.md` and `contracts/` are intentionally omitted because this repository is a dependency-free static HTML5/Vanilla CSS/Vanilla JS website with zero database, persisted schema, or external service APIs. All DOM contracts, CSS class structures, and JS state transitions are specified directly below. `tasks.md` is intentionally not created here (deferred to `/speckit-tasks`).

### Source Code & Repository Layout (repository root)

```text
.
├── index.html                             # [MODIFY] Link 3 CSS + 1 JS; add #profile, #education, #contact in <main>; update #footer Portfolio Status
├── README.md                              # [MODIFY] Update file tree (3 CSS + 1 JS) and check 5 active sections
├── css/
│   ├── tokens.css                         # [UNCHANGED] All primitives already present; zero new color tokens required
│   ├── base.css                           # [UNCHANGED] Existing .page, :focus-visible, .reveal-up, prefers-reduced-motion reused
│   ├── hero.css                           # [UNCHANGED]
│   ├── about.css                          # [UNCHANGED]
│   ├── profile.css                        # [ADD] Section #profile — Backend Layer-Cake Bento & non-color-only tier tags
│   ├── education.css                      # [ADD] Section #education — asymmetric 60/40 academic & languages panels
│   ├── contact.css                        # [ADD] Section #contact — asymmetric 58/42 logistics brief & static outreach panel
│   └── footer.css                         # [UNCHANGED] Existing two-column status map already handles 5/3 counts cleanly
├── js/
│   ├── hero.js                            # [UNCHANGED]
│   ├── scroll-reveal.js                   # [UNCHANGED] Automatically observes compact .reveal-up blocks in #profile, #education, #contact
│   └── contact.js                         # [ADD] Progressive quick-copy email (Clipboard API, ~2.5s timer reset, aria-live, direct manual fallback)
└── docs/
    └── producto/
        ├── PORTFOLIO_TRACEABILITY.md      # [MODIFY] Resolve DEP-03, update Scope & Footer, log SPEC-02 decisions & deferred Documentation UI
        └── evidencia-y-reglas.md          # [MODIFY] Add `Spec Kit` under `Tooling & Testing` preserving rest of master inventory
```

**Structure Decision**: Extend the existing flat, dependency-free modular static structure (`index.html`, `css/<section>.css`, `js/<section>.js`), matching the exact filenames established in `docs/producto/backlog-producto.md` (`css/profile.css`, `css/education.css`, `css/contact.css`) and adding `js/contact.js` for progressive clipboard behavior. No frameworks, build scripts, or extra directories are introduced.

---

## Architecture & Concrete Changes by Affected File

### 1. Document Structure, Section Order & Semantic Markup — `index.html`

#### 1.1 Stylesheet & Script Wiring (`<head>` and end of `<body>`)
- In `<head>`, immediately after `<link rel="stylesheet" href="css/about.css" />` and before `css/footer.css`, add:
  - `<link rel="stylesheet" href="css/profile.css" />`
  - `<link rel="stylesheet" href="css/education.css" />`
  - `<link rel="stylesheet" href="css/contact.css" />`
- At end of `<body>`, immediately after `<script src="js/scroll-reveal.js"></script>`, add:
  - `<script src="js/contact.js"></script>`

#### 1.2 Exact Release R1 Reading Sequence (`FR-006`, `FR-013`)
Inside `<main id="main-content">`, sections MUST appear in exact USM order:
1. `<section class="hero" id="hero" ...>` *(existing)*
2. `<section class="about" id="about" ...>` *(existing)*
3. `<section class="profile" id="profile" aria-labelledby="profile-heading">` *(new)*
4. `<section class="education" id="education" aria-labelledby="education-heading">` *(new)*
5. `<section class="contact" id="contact" aria-labelledby="contact-heading">` *(new)*
Followed by `</main>` and `<footer class="footer" id="footer" aria-label="Site footer">`.

#### 1.3 Evolutionary Section Header Pattern (Shared Structural Rhythm)
Each new section (`#profile`, `#education`, `#contact`) begins with a `.section-grain` equivalent (`profile__grain`, `education__grain`, `contact__grain` with `aria-hidden="true"`), top hairline gradient separator (`::before`), `.page` wrapper, and a compact `<header class="<mod>__header reveal-up" data-delay="0">` containing:
- Semantic `DM Mono` kicker without fragile numeric prefix (`Technical Stack`, `Academic Background`, `Availability & Outreach`)
- Upright `Geist` `<h2>` (`Engineering Profile`, `Education`, `Contact`) with `id="<mod>-heading"`
- Warm gold structural rule (`<div class="<mod>__rule" aria-hidden="true"></div>`)

#### 1.4 Section `#profile` — `Engineering Profile` (`US-R1-02`, `FR-001`–`FR-006`, `FR-016`, `FR-017`)
- **Two-Layer Semantic Structure**:
  - **Layer 01 — `Core Backend`** (`<div class="profile__tier profile__tier--core" role="group" aria-labelledby="profile-tier-core">`):
    - Tier header bar: `<h3 class="profile__tier-heading" id="profile-tier-core">Core Backend</h3>` + supporting mono caption (`Primary engineering focus`).
    - **Crown Card (`Backend & APIs`)**: `<article class="profile__card profile__card--crown reveal-up" data-delay="1">`
      - Left block: `<h4 class="profile__domain-title">Backend &amp; APIs</h4>` and judgment sentence (no redundant `Core Backend` meta label):
        `"I design explicit API contracts, stateless authentication flows, and clear service boundaries before tuning framework details."`
      - Right block: `<ul class="profile__tags" role="list" aria-label="Backend and APIs technologies">` containing strictly the 6 verified items (`Spring Boot`, `Node.js / Express`, `Flask`, `REST APIs`, `WebSockets / Socket.IO`, `JWT`) styled as `.profile__tag--project`.
    - **Paired Dual-Tier Grid** (`<div class="profile__core-pair">`):
      - **Card 2 (`Databases`)**: `<article class="profile__card profile__card--core reveal-up" data-delay="2">`
        - `<h4 class="profile__domain-title">Databases</h4>`
        - Judgment sentence: `"I model schemas around concrete access patterns and data invariants, choosing relational or document persistence based on consistency requirements."`
        - Internal 2-column sub-grid (`.profile__subtiers`):
          - Sub-tier A: `<h5 class="profile__subtier-label profile__subtier-label--project" id="profile-db-project">Project Experience</h5>` + `<ul class="profile__tags" role="list" aria-labelledby="profile-db-project">` -> `PostgreSQL`, `MongoDB`, `SQL`, `Relational & NoSQL Modeling` (`.profile__tag--project`).
          - Sub-tier B: `<h5 class="profile__subtier-label profile__subtier-label--academic" id="profile-db-academic">Academic Familiarity</h5>` + `<ul class="profile__tags" role="list" aria-labelledby="profile-db-academic">` -> `Neo4j`, `Cassandra` (`.profile__tag--academic`).
      - **Card 3 (`Languages`)**: `<article class="profile__card profile__card--core reveal-up" data-delay="3">`
        - `<h4 class="profile__domain-title">Languages</h4>`
        - Judgment sentence: `"I choose languages to fit the problem constraints — from typed object-oriented services and Python APIs to memory-safe concurrency in Rust."`
        - Internal 2-column sub-grid (`.profile__subtiers`):
          - Sub-tier A: `<h5 class="profile__subtier-label profile__subtier-label--project" id="profile-lang-project">Project Experience</h5>` + `<ul class="profile__tags" role="list" aria-labelledby="profile-lang-project">` -> `Java`, `Python`, `JavaScript`, `Rust` (`.profile__tag--project`).
          - Sub-tier B: `<h5 class="profile__subtier-label profile__subtier-label--academic" id="profile-lang-academic">Academic Familiarity</h5>` + `<ul class="profile__tags" role="list" aria-labelledby="profile-lang-academic">` -> `Go`, `C/C++`, `Smalltalk`, `Assembly` (`.profile__tag--academic`).
  - **Layer 02 — `Supporting Depth`** (`<div class="profile__tier profile__tier--supporting" role="group" aria-labelledby="profile-tier-supporting">`):
    - Tier header bar: `<h3 class="profile__tier-heading" id="profile-tier-supporting">Supporting Depth</h3>` + supporting mono caption (`Systems, architecture & verification`).
    - **3-Column Foundation Grid** (`<div class="profile__support-grid">`):
      - **Card 4 (`Systems & Networking`)**: `<article class="profile__card profile__card--supporting reveal-up" data-delay="1">`
        - `<h4 class="profile__domain-title">Systems &amp; Networking</h4>`
        - Judgment sentence: `"When abstractions leak or concurrency blocks, I drop down to protocols, sockets, and synchronization primitives to diagnose root causes."`
        - `<ul class="profile__tags" role="list" aria-label="Systems and Networking technologies">` -> `Linux / Unix`, `TCP / UDP`, `Concurrency`, `WebRTC`, `SDP / ICE / STUN / RTP` (`.profile__tag--supporting`).
      - **Card 5 (`Software Engineering & SDD`)**: `<article class="profile__card profile__card--supporting reveal-up" data-delay="2">`
        - `<h4 class="profile__domain-title">Software Engineering &amp; SDD</h4>`
        - Judgment sentence: `"I treat specifications, architecture diagrams, and SOLID boundaries as explicit constraints that keep both human and AI-assisted work verifiable."`
        - `<ul class="profile__tags" role="list" aria-label="Software Engineering and SDD practices">` -> `Spec-Driven Development (SDD · Human-in-the-Loop)`, `Software Architecture & C4 Model`, `OOP / SOLID / GoF Patterns`, `TDD & BDD`, `Requirements Engineering` (`.profile__tag--supporting`).
      - **Card 6 (`Tooling & Testing`)**: `<article class="profile__card profile__card--supporting reveal-up" data-delay="3">`
        - `<h4 class="profile__domain-title">Tooling &amp; Testing</h4>`
        - Judgment sentence: `"I rely on reproducible containers, automated test suites, and CI pipelines to verify behavior continuously rather than trusting manual runs."`
        - `<ul class="profile__tags" role="list" aria-label="Tooling and Testing technologies">` -> `Git`, `Docker`, `GitHub Actions (CI)`, `Spec Kit`, `Swagger UI`, `JUnit 5 / JaCoCo`, `Jest / Supertest`, `pytest` (`.profile__tag--supporting`).
- **Strict Exclusions Enforced**: Zero percentage bars, zero progress meters, zero ratings, zero low-signal filler (`HTTP/HTTPS`, `Postman`, `Codecov`, `Cucumber`, `Lean Inception`), zero project names, and zero anchor tags (`<a>`) inside `#profile` (`FR-002`, `FR-004`, `FR-005`).

#### 1.5 Section `#education` — `Education` (`US-R1-03`, `FR-007`–`FR-009`, `FR-016`, `FR-017`)
- **Asymmetric 2-Column Grid** (`<div class="education__grid">`, `60fr 40fr` desktop -> `1fr` `<= 900px`):
  - **Left Panel — University Formation** (`<article class="education__panel education__panel--academic reveal-up" data-delay="1">`):
    - Top metadata row: institution kicker `FIUBA / UBA` + explicit status badge `<span class="education__status">2022 &ndash; Present &middot; In progress</span>`.
    - `<h3 class="education__degree">Computer Engineering</h3>`
    - Institution full name: `<p class="education__institution">Faculty of Engineering, University of Buenos Aires</p>`
    - Concise foundations synthesis paragraph: `"Formal engineering training focused on software design, algorithmic problem solving, data modeling, operating systems, and structured software engineering — applied through team and individual engineering projects."`
    - `<h4 class="education__sublabel">Core Foundations</h4>` + `<ul class="education__foundations" role="list" aria-label="Core engineering foundations">` listing strictly the 5 foundation areas: `Software Design`, `Algorithms & Data Structures (ADTs)`, `Databases`, `Systems`, `Software Engineering` (no exhaustive course catalog, no completion percentage, no corporate employment claims, no LeetCode metrics).
  - **Right Panel — Languages** (`<article class="education__panel education__panel--languages reveal-up" data-delay="2">`):
    - `<h3 class="education__panel-title">Languages</h3>`
    - Structured list (`.education__lang-list`):
      - **Spanish**: `<h4 class="education__lang-name">Spanish</h4>` + `<span class="education__lang-badge">Native</span>`.
      - **English**: `<h4 class="education__lang-name">English</h4>` + `<span class="education__lang-badge education__lang-badge--factual">Daily Technical Use</span>` + factual observable usage list (`<ul class="education__lang-facts" role="list">`):
        - `"Daily technical documentation reading and audiovisual consumption without subtitles."`
        - `"Daily programming, code review, specifications, and technical writing in English."`
        - `"Functional written and spoken communication in active practice (no official international certification exam taken)."`
    - Zero CEFR labels (`A1`–`C2`) or exam claims (`IELTS`, `TOEFL`, `Cambridge`).

#### 1.6 Section `#contact` — `Contact` (`US-R1-04` / `DEP-03`, `FR-010`–`FR-012`, `FR-016`, `FR-017`)
- **Asymmetric 2-Column Grid** (`<div class="contact__grid">`, `58fr 42fr` desktop -> `1fr` `<= 900px`):
  - **Left Column — Differential Value & Logistics Brief** (`<div class="contact__brief reveal-up" data-delay="1">`):
    - Availability badge: `<p class="contact__availability"><span class="contact__availability-dot" aria-hidden="true"></span><span>Open to Early Career Opportunities</span></p>`
    - `<h3 class="contact__subheading">Availability &amp; Logistics</h3>`
    - Semantic `<dl class="contact__details">`:
      1. `<dt>Target Roles</dt>` -> `<dd>Intern, Junior / Entry-Level, and New Grad roles in Backend Software Engineering, Software Engineering, and AI-assisted development under Spec-Driven Development (SDD).</dd>`
      2. `<dt>Location &amp; Modality</dt>` -> `<dd>Buenos Aires, Argentina (UTC-3). Open to remote roles across LATAM and internationally, as well as hybrid or onsite roles in Buenos Aires.</dd>`
      3. `<dt>Preferred Channel</dt>` -> `<dd>Email for formal hiring processes and interview coordination; LinkedIn for quick initial outreach.</dd>`
      4. `<dt>Response Time</dt>` -> `<dd>Typically within 24 to 48 business hours.</dd>`
  - **Right Column — Native Static Outreach Panel** (`<div class="contact__panel reveal-up" data-delay="2">`):
    - `<h3 class="contact__panel-title">Direct Channels</h3>`
    - **Plain Email Display + Quick-Copy Control**:
      - Label: `<p class="contact__email-label">Direct Email</p>`
      - Container (`.contact__email-box`):
        - Plainly displayed email text: `<span class="contact__email-value" id="contact-email-value">valencarmoon@gmail.com</span>` (zero prohibited `aria-labelledby` on generic `<span>`, preserving `"valencarmoon@gmail.com"` as the exact readable text).
        - Native button (progressively enhanced — hidden by default in HTML and revealed by `js/contact.js` on initialization so zero dead buttons appear when JS is disabled): `<button type="button" class="contact__copy-btn" id="contact-copy-btn" data-email="valencarmoon@gmail.com" data-copy-state="idle" aria-describedby="contact-copy-status" hidden>` with inline SVG copy/check icon (`aria-hidden="true"`) + `<span class="contact__copy-label">Copy email</span>`.
      - Persistent accessible live region directly below `.contact__email-box`:
        `<p class="contact__copy-status" id="contact-copy-status" role="status" aria-live="polite" aria-atomic="true"></p>`
    - **Direct Native Action Links** (`.contact__actions`):
      - Primary native Email link: `<a class="contact__action contact__action--primary" href="mailto:valencarmoon@gmail.com" aria-label="Send email to valencarmoon@gmail.com">` (`Send Email`).
      - Secondary LinkedIn link: `<a class="contact__action contact__action--secondary" href="https://www.linkedin.com/in/valentinocarmona" target="_blank" rel="noopener noreferrer" aria-label="Open LinkedIn profile">` (`LinkedIn`).
- **Strict Exclusions Enforced (`FR-012`)**: Zero `<form>`, `<input>`, `<textarea>`, zero phone number, zero GitHub link, and zero `Download CV` button inside `#contact`.

#### 1.7 `Footer` Synchronization (`FR-014`)
Update `.footer__status-map` inside `#footer` in `index.html` (preserving existing non-interactive `<li role="listitem">` markup with zero `<a>` elements):
- **`Currently Available` (5 items)**:
  1. `Hero`
  2. `About / Engineering Identity`
  3. `Engineering Profile`
  4. `Education`
  5. `Contact`
- **`In Development` (3 items)**:
  1. `Projects`
  2. `Engineering Practices`
  3. `Algorithms & Data Structures`

---

### 2. Modular CSS Architecture — `css/profile.css`, `css/education.css`, `css/contact.css`

All three stylesheets MUST:
- Consume every color, font, spacing, border, radius, and motion value strictly through `css/tokens.css` via `var(--...)` (zero raw hex literals outside SVG grain data-URIs, zero raw pixel border-radius literals).
- Enforce `min-width: 0` on grid/flex children and `overflow-wrap: break-word` where long mono strings appear (e.g., `Spec-Driven Development (SDD · Human-in-the-Loop)` or `valencarmoon@gmail.com`) so `360px` mobile viewports maintain **zero horizontal overflow** (`FR-017`).
- Respect `@media (prefers-reduced-motion: reduce)` by disabling any non-essential hover transform/transition in component styles (in addition to `base.css`'s `.reveal-up` rule).
- Never use `--color-text-tertiary` for readable text or interactive component borders, and never place `--color-text-secondary` on `--color-bg-muted` (`4.17:1` FAIL).

#### 2.1 `css/profile.css` (`#profile` — Backend Layer-Cake Bento)
- **Section Container & Header**: `.profile` mirrors `.about` (`position: relative; padding-block: clamp(var(--space-20), 12vw, var(--space-32)); background-color: var(--color-bg-base); overflow: hidden;`) with `.profile::before` top gradient hairline and `.profile__grain`. `.profile__inner` stacks header + Tier 1 + Tier 2 with `gap: var(--space-12)`.
- **Tier Containers**:
  - `.profile__tier`: `display: flex; flex-direction: column; gap: var(--space-4);`
  - `.profile__tier-header`: flex row (`justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: var(--space-2);`).
  - `.profile__tier-heading`: `DM Mono`, `--text-xs`, uppercase, `--tracking-widest`; `--color-accent` for Core Backend (`8.79:1`), `--color-text-secondary` for Supporting Depth (`5.76:1`).
- **Layer 01 — Core Backend**:
  - `.profile__card--crown`: `--color-bg-raised`, `border: var(--rule-width) solid var(--rule-color)`, `border-left: 2px solid var(--color-accent)`, `border-radius: var(--radius-md)` (`6px`), `padding: var(--space-6)`, desktop `display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-8); align-items: center;`.
  - `.profile__core-pair`: `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-4);`.
  - `.profile__card--core`: `--color-bg-raised`, `border: var(--rule-width) solid var(--rule-color)`, `border-radius: var(--radius-md)`, `padding: var(--space-6)`, `display: flex; flex-direction: column; gap: var(--space-5);`.
  - `.profile__subtiers`: `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-5); padding-top: var(--space-4); border-top: var(--rule-width) solid var(--color-bg-muted); margin-top: auto;`. Second sub-tier (`.profile__subtier--academic`) gets `border-left: var(--rule-width) solid var(--color-bg-muted); padding-left: var(--space-5);` above `1024px`, collapsing to a horizontal top divider at `<= 1024px`.
  - `.profile__subtier-label`: explicit `DM Mono`, `--text-xs`, `--weight-medium`, uppercase, `--tracking-wide`, `--leading-normal` (`--color-text-primary` for `Project Experience`, `--color-text-secondary` for `Academic Familiarity`, `5.52:1` on raised).
- **Layer 02 — Supporting Depth**:
  - `.profile__support-grid`: `display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-4);`.
  - `.profile__card--supporting`: `--color-bg-base`, `border: var(--rule-width) solid var(--rule-color)`, `border-radius: var(--radius-md)`, `padding: var(--space-5)`, `display: flex; flex-direction: column; gap: var(--space-4);`.
- **Non-Color-Only Tag System (Verified WCAG 2.2 AA)**:
  - `.profile__tags`: `display: flex; flex-wrap: wrap; gap: var(--space-2);`.
  - `.profile__tag`: `DM Mono`, `--text-xs`, `--leading-normal`, `padding: var(--space-1) var(--space-3)`, `border-radius: var(--radius-sm)` (`4px`).
  - `.profile__tag--project`: `background-color: var(--color-bg-muted); color: var(--color-text-primary); border: var(--rule-width) solid var(--color-bg-muted);` (**`12.19:1`** AAA).
  - `.profile__tag--academic`: `background-color: transparent; color: var(--color-text-secondary); border: var(--rule-width) dashed var(--color-text-secondary);` (**`5.52:1`** AA on `--color-bg-raised` for both text and dashed border).
  - `.profile__tag--supporting`: `background-color: var(--color-bg-raised); color: var(--color-text-primary); border: var(--rule-width) solid var(--rule-color);` (**`16.13:1`** AAA).
- **Responsive Breakpoints**:
  - `<= 1024px`: `.profile__subtiers` stacks internally to `1fr` (horizontal top border replacing vertical left border) so 2-column `Databases`/`Languages` cards never feel cramped on tablets.
  - `<= 900px`: `.profile__card--crown`, `.profile__core-pair`, and `.profile__support-grid` collapse cleanly to `1fr`.
  - `<= 680px`: `.profile` `padding-block: var(--space-16)`, card padding tightens to `var(--space-5)`.

#### 2.2 `css/education.css` (`#education` — Asymmetric 60/40 Academic & Languages)
- **Section Container**: `.education` mirrors `.about`/`.profile` (`padding-block: clamp(var(--space-20), 12vw, var(--space-32))`, top gradient hairline `::before`, `.education__grain`, `.page` wrapper).
- **Grid**: `.education__grid`: `display: grid; grid-template-columns: 60fr 40fr; gap: var(--space-6); align-items: stretch;`.
- **Elevated Panels**: `.education__panel`: `--color-bg-raised`, `border: var(--rule-width) solid var(--rule-color)`, `border-radius: var(--radius-md)` (`6px`), `padding: clamp(var(--space-6), 3vw, var(--space-8))`, `display: flex; flex-direction: column; gap: var(--space-5);`.
- **University Panel Details**:
  - `.education__status`: `DM Mono`, `--text-xs`, `--color-accent`, `border: var(--rule-width) solid var(--color-accent)`, `background-color: var(--color-accent-dim)` (`6.16:1` alpha-composited on raised), `border-radius: var(--radius-sm)`, `padding: var(--space-1) var(--space-3)`.
  - `.education__degree`: `Geist`, `clamp(var(--text-lg), 2.2vw, var(--text-xl))`, `--weight-semibold`, `--color-text-primary`.
  - `.education__institution` & `.education__summary`: `--color-text-secondary` (**`5.52:1`** on raised), `--leading-loose`.
  - `.education__foundations`: `display: flex; flex-wrap: wrap; gap: var(--space-2);` using `--color-bg-muted` + `--color-text-primary` (**`12.19:1`**) tags (`--radius-sm`).
- **Languages Panel Details**:
  - `.education__lang-item`: separated by `border-top: var(--rule-width) solid var(--color-bg-muted)` for the second entry (`English`).
  - `.education__lang-facts`: structured vertical list with a `—` mono marker via CSS `::before` (`color: var(--color-accent); font-family: var(--font-mono);`) and `--color-text-secondary` body text (`5.52:1`).
- **Responsive Breakpoints**:
  - `<= 900px`: `.education__grid` collapses to `1fr`.
  - `<= 680px`: `.education` `padding-block: var(--space-16)`, panel padding `var(--space-5)`.

#### 2.3 `css/contact.css` (`#contact` — Asymmetric 58/42 Brief & Native Outreach)
- **Section Container**: `.contact` mirrors `.about`/`.profile`/`.education` (`padding-block: clamp(var(--space-20), 12vw, var(--space-32))`, top gradient hairline `::before`, `.contact__grain`, `.page` wrapper).
- **Grid**: `.contact__grid`: `display: grid; grid-template-columns: 58fr 42fr; gap: clamp(var(--space-8), 5vw, var(--space-12)); align-items: start;`.
- **Left Column (Logistics Brief)**:
  - `.contact__availability`: inline-flex badge with solid `6px` `--color-accent` dot + `DM Mono` `--text-xs` uppercase `--color-accent` label (`8.79:1` on base).
  - `.contact__details` (`<dl>`): structured rows separated by `var(--rule-width) solid var(--color-bg-muted)` hairlines (`padding-block: var(--space-4)`), with `<dt>` in `DM Mono` `--text-xs` uppercase `--color-text-primary` (`16.84:1`) and `<dd>` in `Geist` `--text-base` `--weight-light` `--color-text-secondary` (`5.76:1`).
- **Right Column (Outreach Action Panel)**:
  - `.contact__panel`: `--color-bg-raised`, `border: var(--rule-width) solid var(--rule-color)`, `border-radius: var(--radius-md)` (`6px`), `padding: var(--space-6)`, `display: flex; flex-direction: column; gap: var(--space-5);`.
  - `.contact__email-box`: `--color-bg-base` inset box (`border: var(--rule-width) solid var(--rule-color)`, `border-radius: var(--radius-sm)`, `padding: var(--space-3) var(--space-4)`), flex row (`justify-content: space-between; align-items: center; gap: var(--space-3); flex-wrap: wrap;`), showing `.contact__email-value` in `DM Mono` `--text-sm` `--color-text-primary` (`16.84:1`, `overflow-wrap: anywhere` for `360px` safety).
  - **Interactive States (Mandatory per `shadcn/SKILL.md` & WCAG 2.2 AA 1.4.11)**:
    - `.contact__copy-btn`: `min-height: 2.75rem` (`44px`), `padding: var(--space-2) var(--space-4)`, `border-radius: var(--radius-sm)`, `DM Mono`, `--text-xs`, uppercase, `border: var(--rule-width) solid var(--color-text-secondary)` (`5.76:1` on base), `color: var(--color-text-primary)`, `background: transparent`, `cursor: pointer`.
      - `:hover` / `:focus-visible`: `border-color: var(--color-accent); color: var(--color-accent);`.
      - `:active`: `border-color: var(--color-accent-hover); color: var(--color-accent-hover);`.
      - `[data-copy-state="copied"]`: `border-color: var(--color-accent); background-color: var(--color-accent-dim); color: var(--color-accent);` (`6.60:1` alpha-composited on base).
      - `[data-copy-state="fallback"]`: `border-color: var(--color-text-secondary); background-color: var(--color-bg-muted); color: var(--color-text-primary);`.
    - `.contact__copy-status`: `min-height: 1.25rem` (prevents layout shift when feedback appears/clears), `DM Mono`, `--text-xs`, `--leading-normal`; `--color-accent` on `data-status-type="copied"` (`8.42:1` on raised), `--color-text-primary` with `border-left: 2px solid var(--color-text-secondary); padding-left: var(--space-3);` on `data-status-type="fallback"` (`16.13:1` on raised).
    - `.contact__actions`: `display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3);` (collapsing to `1fr` on `<= 480px`).
    - `.contact__action`: `min-height: 2.75rem` (`44px`), `border-radius: var(--radius-sm)`, `DM Mono`, `--text-xs`, uppercase, centered flex with inline SVG icon.
      - `--primary` (`Send Email`): mirrors `.hero__cv-btn` (`color: var(--color-accent); border: var(--rule-width) solid var(--color-accent);` -> solid `--color-accent` fill with `--color-bg-base` text on hover/focus-visible; `--color-accent-hover` on active).
      - `--secondary` (`LinkedIn`): mirrors `.footer__cv-btn` (`color: var(--color-text-primary); border: var(--rule-width) solid var(--color-text-secondary);` -> `--color-accent` text & border on hover/focus-visible; `--color-accent-hover` on active).
- **Responsive Breakpoints**:
  - `<= 900px`: `.contact__grid` collapses to `1fr`.
  - `<= 680px`: `.contact` `padding-block: var(--space-16)`, `.contact__panel` padding `var(--space-5)`.
  - `<= 480px`: `.contact__actions` stacks to `1fr`; `.contact__copy-btn` expands cleanly to `width: 100%` for comfortable thumb reach.

---

### 3. Progressive JavaScript Module — `js/contact.js` (`FR-011`, `FR-017`, `SC-005`)

Author as a self-contained, zero-dependency IIFE (`"use strict"`) matching `js/hero.js` and `js/scroll-reveal.js`:

- **Constants & DOM Hooks**:
  - `COPY_RESET_MS = 2500`
  - `DEFAULT_LABEL = "Copy email"`
  - `COPIED_LABEL = "Email copied"`
  - `FALLBACK_LABEL = "Copy manually"`
  - Elements resolved defensively by ID (`#contact-copy-btn`, `#contact-email-value`, `#contact-copy-status`); exits silently with zero console errors if any element is absent.
- **State Machine & Timer Discipline**:
  - Maintain module-scoped `resetTimerId = null`, `announceRafId = null`, and monotonic invocation counter `copySeq = 0`.
  - Helper `clearResetTimer()`: if `resetTimerId !== null`, calls `window.clearTimeout(resetTimerId)` and sets `resetTimerId = null`.
  - Helper `clearAnnounceRaf()`: if `announceRafId !== null`, calls `window.cancelAnimationFrame(announceRafId)` and sets `announceRafId = null`.
  - Helper `resetCopyState()`: calls `clearResetTimer()` and `clearAnnounceRaf()`, restores `button.setAttribute("data-copy-state", "idle")`, restores label text to `DEFAULT_LABEL`, clears `statusEl.textContent = ""`, and removes `data-status-type`.
  - Helper `announceStatus(type, message)`:
    - Calls `clearAnnounceRaf()` and sets `statusEl.setAttribute("data-status-type", type)`.
    - To ensure assistive technologies re-announce on rapid repeated activations when the text string is identical, clears `statusEl.textContent = ""` and stores `announceRafId = window.requestAnimationFrame(...)` to set `statusEl.textContent = message` and clear `announceRafId = null` (preventing stale frames from firing after a reset or newer click).
  - Helper `selectVisibleEmail(emailEl)`:
    - Wrapped in `try/catch` (never throws): uses `document.createRange()` + `range.selectNodeContents(emailEl)` + `window.getSelection()` (`removeAllRanges()` + `addRange(range)`) so keyboard/mouse users in clipboard-restricted environments can immediately press `Ctrl+C` / `Cmd+C`.
- **Click / Activation Flow (`handleCopyClick`)**:
  1. Read `email = button.getAttribute("data-email") || (emailEl ? emailEl.textContent.trim() : "")`.
  2. Increment `var currentSeq = ++copySeq;` and call `clearResetTimer()` + `clearAnnounceRaf()`.
  3. Check `canUseClipboard = Boolean(navigator.clipboard && typeof navigator.clipboard.writeText === "function" && window.isSecureContext !== false)`.
  4. **If `canUseClipboard` is true**:
     - Invoke `navigator.clipboard.writeText(email).then(onCopySuccess, onCopyFallback)`.
     - **`onCopySuccess()`**:
       - Guard stale promises: `if (currentSeq !== copySeq) return;`.
       - Call `clearResetTimer()` inside the async callback (preventing leaked timers on rapid concurrent clicks).
       - `button.setAttribute("data-copy-state", "copied")`
       - `labelEl.textContent = COPIED_LABEL`
       - `announceStatus("copied", "Email address copied to clipboard: " + email)`
       - `resetTimerId = window.setTimeout(resetCopyState, COPY_RESET_MS)`
     - **`onCopyFallback()`**:
       - Guard stale promises: `if (currentSeq !== copySeq) return;`.
       - Calls `activateManualFallback(email)` — zero unhandled promise rejection, zero console error.
  5. **If `canUseClipboard` is false**:
     - Immediately calls `activateManualFallback(email)` (zero deprecated `document.execCommand("copy")`).
  6. **`activateManualFallback(email)`**:
     - Calls `clearResetTimer()`.
     - Calls `selectVisibleEmail(emailEl)`.
     - `button.setAttribute("data-copy-state", "fallback")`
     - `labelEl.textContent = FALLBACK_LABEL`
     - `announceStatus("fallback", "Automatic copy unavailable. Select and copy " + email + " above, or use Send Email.")`
     - Does **not** schedule an auto-reset timer: fallback guidance remains visible until the next user activation (or page reload) so keyboard and screen-reader users are never rushed while copying manually (WCAG 2.2 SC 2.2.1).
- **Initialization**: Bind on `DOMContentLoaded` (or immediately if `document.readyState !== "loading"`), matching `js/hero.js` and `js/scroll-reveal.js`. On init, reveal the progressively enhanced button (`button.hidden = false`) before attaching the click listener.

---

### 4. Documentation & Traceability Synchronization (`FR-015`, Constitution VI)

Before closing `SPEC-02`, synchronize all three repository documents:

1. **`docs/producto/PORTFOLIO_TRACEABILITY.md`** *(neutral professional Spanish per Language Separation constraint)*:
   - Update header metadata:
     - `Scope actual`: `HERO (Section 01) · ABOUT (Section 02) · ENGINEERING PROFILE (Section 03) · EDUCATION (Section 07) · CONTACT (Section 08) · FOOTER`
     - `Ultima actualizacion`: `2026-12-08`
   - Update **`DEP-03 -- CONTACT`**:
     - Change status from `EN_ESPERA` to **`RESUELTO -- seccion Contact construida en SPEC-02 (2026-12-08)`**.
     - Document concrete differential value delivered (Early Career availability, target roles, Buenos Aires `UTC-3` remote/hybrid/onsite modality, preferred channel Email vs. LinkedIn, 24–48 business-hour response expectation), native static operability (`valencarmoon@gmail.com` visible display, quick-copy with `~2.5s` auto-reset + `aria-live` + manual fallback, direct `mailto:` and LinkedIn links), explicit rejection of Formspree/contact forms, personal phone number, and duplicate GitHub/CV links, and affected files (`index.html`, `css/contact.css`, `js/contact.js`).
   - Add three new tables under **Section 3 (`REGISTRO DE DECISIONES DE DISENO`)**:
     - **`ENGINEERING PROFILE (Section 03)`**: Backend Layer-Cake Bento two-tier layout, curated high-signal inventory (`Spec Kit` added, filler removed), non-color-only `Project Experience` vs. `Academic Familiarity` differentiation (explicitly documenting the `4.17:1` `--color-bg-muted` contrast guard), one-sentence engineering judgment per domain, zero bars/ratings, zero premature project links (`US-R3-07`), and **deferred extended view (`Documentation UI with Persistent Sidebar Navigation` recorded as planned future evolution aligned with Release 3 / `SPEC-08` and `Archivos Granulares` distillation)**.
     - **`EDUCATION (Section 07)`**: Asymmetric `60/40` two-column layout, `Computer Engineering` at `FIUBA / UBA` (`2022 – Present · In progress`, zero percentage/graduation/corporate claims), concise 5-area core foundations synthesis (no exhaustive course list, no LeetCode duplication), `Spanish (Native)` + factual observable `English` usage (zero CEFR claims).
     - **`CONTACT (Section 08)`**: Asymmetric `58/42` two-column layout, semantic `<dl>` differential value brief, native static outreach card, zero new color tokens (`--color-accent` confirmation + monochrome fallback), progressive `js/contact.js` without deprecated `execCommand`.
   - Update **`FOOTER`** table: update `Portfolio Status` entry from `2 Currently Available / 6 In Development` to `5 Currently Available` (`Hero`, `About / Engineering Identity`, `Engineering Profile`, `Education`, `Contact`) and `3 In Development` (`Projects`, `Engineering Practices`, `Algorithms & Data Structures`), keeping `0` interactive links.
2. **`docs/producto/evidencia-y-reglas.md`** *(neutral professional Spanish)*:
   - Under Section 2 (`Inventario técnico verificado`), row **`Tooling & Testing`**, add `Spec Kit` to the `Experiencia práctica` column while keeping every other entry in the master table completely intact for future case studies and the deferred extended documentation view.
3. **`README.md`**:
   - Update **Structure** tree to include `css/profile.css`, `css/education.css`, `css/contact.css`, and `js/contact.js`.
   - Update **Sections (in progress)** checklist to check the five active Release R1 sections (`[x] Hero`, `[x] About / Engineering Identity`, `[x] Engineering Profile`, `[x] Education`, `[x] Contact`) while keeping `[ ] Projects`, `[ ] Engineering Practices`, and `[ ] Algorithms & Data Structures` unchecked.

---

## Requirements Traceability Matrix (`FR-001`–`FR-017`)

| Requirement | Affected Files | Architectural Implementation | Verified By |
|---|---|---|---|
| `FR-001` | `index.html`, `css/profile.css` | Six domains in Backend Layer-Cake Bento: Layer 01 Core Backend (`Backend & APIs` crown + `Databases`, `Languages` 50/50) -> Layer 02 Supporting Depth (`Systems & Networking`, `Software Engineering & SDD`, `Tooling & Testing` 3-col) | `SC-001`, `SC-002` |
| `FR-002` | `index.html` (`#profile`) | Exact curated high-signal verified technology list (6 domains, `Spec Kit` included, zero low-signal filler/duplicates) | `SC-001`, `SC-002` |
| `FR-003` | `index.html`, `css/profile.css` | Dual-column labeled sub-tiers (`Project Experience` vs. `Academic Familiarity`) with text headings, hairline divider, solid fill (`12.19:1`) vs. transparent dashed border (`5.52:1`) | `SC-001`, `SC-007` |
| `FR-004` | `index.html`, `css/profile.css` | Zero percentage bars/ratings/arbitrary levels; 6 concise one-sentence engineering judgment statements | `SC-002`, `SC-007` |
| `FR-005` | `index.html` (`#profile`) | Zero project citations and zero links to unpublished case-study pages or deferred Documentation UI | `SC-002` |
| `FR-006` | `index.html` (`<main>`) | `#profile` placed immediately after `#about`; scannable Home synthesis | `SC-001`, `SC-007` |
| `FR-007` | `index.html`, `css/education.css` | `Computer Engineering` at `FIUBA / UBA` (`2022 – Present · In progress`); zero graduation, percentage, or corporate claims | `SC-003`, `SC-007` |
| `FR-008` | `index.html`, `css/education.css` | Concise core foundations synthesis (5 areas) without exhaustive course list or LeetCode metrics | `SC-003` |
| `FR-009` | `index.html`, `css/education.css` | `Languages` panel: `Spanish (Native)` + factual observable `English` usage; zero CEFR or exam claims | `SC-003`, `SC-007` |
| `FR-010` | `index.html`, `css/contact.css` | Asymmetric logistics brief (`<dl>`): Early Career availability, target roles, Buenos Aires `UTC-3` modality, preferred channel, 24–48 business-hour response time | `SC-004` |
| `FR-011` | `index.html`, `css/contact.css`, `js/contact.js` | Visible `valencarmoon@gmail.com`, progressively enhanced quick-copy (`hidden` without JS, revealed by `js/contact.js`) with immediate visual + `aria-live="polite"` confirmation, `~2.5s` clean timer reset on `copied`, persistent manual fallback until next activation/reload, `mailto:` and LinkedIn links | `SC-004`, `SC-005` |
| `FR-012` | `index.html` (`#contact`) | Strictly excludes personal phone number, `<form>` controls, GitHub link, and `Download CV` | `SC-004`, `SC-007` |
| `FR-013` | `index.html` (`<main>`) | Exact Release R1 section sequence: `#hero` -> `#about` -> `#profile` -> `#education` -> `#contact` -> `#footer` | `SC-006`, `SC-007` |
| `FR-014` | `index.html` (`#footer`) | Read-only `Portfolio Status` updated to 5 `Currently Available` and 3 `In Development` (`0` links) | `SC-006` |
| `FR-015` | `PORTFOLIO_TRACEABILITY.md`, `evidencia-y-reglas.md`, `README.md` | `DEP-03` resolved, SPEC-02 decisions + deferred Documentation UI logged, `Spec Kit` added to master inventory, `README.md` synced to 5 active sections & new files | `SC-006`, Gate 5 |
| `FR-016` | `index.html` | 100% factual, hype-free professional English across all UI copy (`EVIDENCE_FIRST`, `NO_HYPE`, `CI`-only, zero retroactive SDD) | `SC-007`, Gate 1 |
| `FR-017` | `index.html`, `css/profile.css`, `css/education.css`, `css/contact.css`, `js/contact.js` | WCAG 2.2 AA contrast (`>= 5.52:1`), keyboard traversal, visible focus rings, `>= 44x44px` hit targets, non-color-only tiers, `prefers-reduced-motion`, `aria-live`, zero overflow (`360px`–`1920px`) | `SC-005`, `SC-007`, Gate 3 |

---

## Verification & Acceptance Testing Strategy

Full runnable commands, viewport matrices, clipboard test scripts, and pass/fail rubrics live in [quickstart.md](quickstart.md). Verification maps directly to `SC-001`–`SC-007` and all Edge Cases:

1. **Engineering Profile Hierarchy, Curated Inventory & Zero-Noise Audit (`SC-001`, `SC-002`, `FR-001`–`FR-006`)**: Verify exact 6 domains in two-layer Backend Layer-Cake Bento, exact curated tags (`Spec Kit` present; `HTTP/HTTPS`, `Postman`, `Codecov`, `Cucumber`, `Lean Inception` absent from `#profile`), dual-tier visual + textual separation in `Databases` and `Languages`, 6 concise judgment sentences, `0` bars/ratings, and `0` anchor links inside `#profile`.
2. **Education Academic & Language Transparency Audit (`SC-003`, `FR-007`–`FR-009`)**: Verify `Computer Engineering`, `FIUBA / UBA`, `2022 – Present · In progress`, 5 concise foundation areas (zero exhaustive course list, zero LeetCode metrics), `Spanish (Native)`, factual `English` usage, and `0` CEFR/graduation/corporate-employment claims.
3. **Contact Differential Value & Exclusions Audit (`SC-004`, `FR-010`, `FR-012`)**: Verify `< 20s` scannability of all 4 logistics rows, valid `mailto:valencarmoon@gmail.com` and LinkedIn links, and `0` `<form>` elements, `0` phone numbers, `0` GitHub/CV duplicates inside `#contact`.
4. **Quick-Copy Email State Machine & Edge-Case Verification (`SC-005`, `FR-011`, Edge Cases: Clipboard granted, Rapid repeated clicks, Clipboard denied/unavailable)**:
   - *Clipboard granted*: Activate `Copy email` via click and keyboard (`Enter`/`Space`), verify clipboard contains `valencarmoon@gmail.com`, verify immediate visible state (`Email copied`) and `aria-live="polite"` text, and confirm clean auto-reset to `Copy email` after `~2.5s`.
   - *Rapid repeated clicks*: Trigger 3–4 rapid clicks within 1 second; verify zero stacked notifications, timer restarts cleanly, and control resets cleanly `~2.5s` after the final click.
   - *Clipboard blocked/unavailable*: Simulate missing `navigator.clipboard` or rejected `writeText()`; verify `0` console errors / unhandled rejections, visible manual-copy fallback announcement in `aria-live="polite"`, visible email remains selectable, and `Send Email` + `LinkedIn` stay operational.
5. **Footer Status & Documentation Synchronization Audit (`SC-006`, `FR-014`, `FR-015`)**: Verify `#footer` `.footer__status-map` lists exactly 5 `Currently Available` and 3 `In Development` with `0` `<a>` elements, and verify synchronized updates in `docs/producto/PORTFOLIO_TRACEABILITY.md` (`DEP-03` resolved, deferred Documentation UI logged), `docs/producto/evidencia-y-reglas.md` (`Spec Kit` added, remaining master rows preserved), and `README.md`.
6. **WCAG 2.2 AA, Responsive Overflow, Reduced Motion & Editorial Integrity Audit (`SC-007`, `FR-016`, `FR-017`)**: Verify `scrollWidth <= clientWidth` across `360px`, `390px`, `680px`, `768px`, `900px`, `1280px`, `1440px`, `1920px`; confirm `>= 4.5:1` text and `>= 3:1` interactive border contrast; verify full keyboard traversal (`h1`->`h2`->`h3`->`h4`->`h5`), `:focus-visible`, `prefers-reduced-motion: reduce`, `scroll-reveal.js` mobile visibility, `0` console errors, `0` `404` responses, and `0` hype/truthfulness violations.

---

## Scope Guardrails (Explicit Exclusions)

The following items are strictly **out of scope** for `SPEC-02` and MUST NOT be added in `/speckit-tasks`:
- Implementing `Projects`, `Engineering Practices`, `Algorithms & Data Structures`, or `Global Nav` (Releases R2–R4).
- Building the extended technical documentation page (`Documentation UI with Persistent Sidebar Navigation` — only documented as deferred in `PORTFOLIO_TRACEABILITY.md`).
- Adding project citations or case-study links inside `#profile` (`US-R3-07`) or `#about` pillars (`US-R2-05`).
- Adding contact forms, third-party form endpoints (e.g., Formspree), personal phone numbers, or duplicate GitHub / `Download CV` links inside `#contact`.
- Adding skill percentage bars, proficiency meters, CEFR ratings, or new color tokens to `css/tokens.css`.
- Generating `img/og-preview.png` (`MIS-03`, Release 4).

---

## Complexity Tracking

No constitutional violations exist. All design choices strictly adhere to `.specify/memory/constitution.md` v1.0.0 and `.agents/skills/shadcn/SKILL.md` with zero added dependencies, zero new color tokens, and zero architectural drift.
