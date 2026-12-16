# Implementation Plan: EasyEat Deep Case Study (`SPEC-03B`)

**Branch**: `003B-easyeat-case-study` | **Date**: 2026-12-15 | **Spec**: [spec.md](spec.md)  
**Input**: Feature specification from `specs/003B-easyeat-case-study/spec.md` (`US-R2-06`, Release R2 · Sprint 002 · Activities `A03`, `A04` · Flagship Case Study #1 · Scope: `F01`–`F06`)  
**Research Basis**: [research.md](research.md)

---

## Summary

Publish **EasyEat** as the portfolio's first live Flagship Case Study (`1/9` published, `8/9` remaining unpublished) in strict compliance with `.specify/memory/constitution.md` (`v1.2.0`), `.agents/skills/shadcn/SKILL.md`, `specs/003-projects-case-studies/plan.md` (`SPEC-03`), and `FR-001`–`FR-018` (including `FR-014a`):

1. **Published Case-Study Page (`src/projects/easyeat.html`)**: Derive `src/projects/easyeat.html` directly from the `SPEC-03` reusable blueprint (`src/projects/_template.html`), stripping the internal blueprint banner and `noindex, nofollow` directive, configuring EasyEat-specific `<title>`, `<meta name="description">`, canonical URL, and text-only social metadata (deferring `og:image` / `MIS-03` and cross-page Open Graph audits to `SPEC-10`), and populating all **8 canonical `F01`–`F06` blocks** with verified repository evidence from `https://github.com/ValentinoCarmonaS/G12---GDSI` (`main`, 28 merged specs `001`–`028`, excluding unmerged branch `029`).
2. **Structured Technical Artifacts (2 Inline SVGs + 2 Verifiable Excerpts)**: Embed **2 token-driven inline semantic `<svg>` diagrams** (`Diagram 1`: Multi-Tenant & 4-Role Operational Architecture + Mercado Pago Payment/Webhook Boundary in Block 3; `Diagram 2`: Scrum + Spec Kit Team-Scale SDD Pipeline in Block 6) with accessible `<title>`/`<desc>` semantics and local narrow-viewport containment, plus **2 concise verifiable excerpts** directly from `G12---GDSI` (`Excerpt 1`: `WebhookSignatureValidator.java` fail-closed `INV-08` guard framed transparently as SDD-specified/audited in Block 5; `Excerpt 2`: `.github/workflows/ci.yml` + `easyeat/backend/pom.xml` JaCoCo `>= 80%` `BUNDLE` gate omitting historical snapshot percentages in Block 7). Zero decorative UI screenshots.
3. **Deterministic 90-Second `Live Demo` Gate & Conditional Credentials (`FR-014`, `FR-014a`)**: Execute a pre-publication reachability probe against `https://easyeat-frontend.onrender.com` (up to 90s allowing Render free-tier cold-start retries). When verified active (`HTTP 2xx`/`3xx`), expose `Live Demo ↗` consistently in both `easyeat.html` and Home `#projects` card #1, render the compact `Live Demo Access & Test Credentials` block inside `Overview & Context` (4 seeded role accounts + shared `Password123` + owner-authorized Mercado Pago sandbox test buyer credentials + incognito note + ~30–60s cold-start notice), and progressively enhance copy controls via a new zero-dependency module (`src/js/case-study-copy.js`). When unavailable, cleanly omit `Live Demo` from BOTH layers AND omit the credentials block and JS module completely.
4. **Surgical Home Integration & Governance Sync (`FR-002`, `FR-003`, `FR-018`)**: Transition **only** featured card #1 (`EasyEat`) in `src/index.html#projects` from `.project-card--unpublished` to `.project-card--published` (reusing `SPEC-03`'s zero-JS stretched-link CSS with zero nested `<a>` tags and zero double navigation), keep the remaining 8 project cards protected at `Case study coming soon` (zero 404s), preserve `#footer` (`6/2`), `#about`, and `#profile` untouched, and synchronize `docs/producto/PORTFOLIO_TRACEABILITY.md` and `README.md`.

---

## Technical Context

**Language/Version**: HTML5, Vanilla CSS (CSS Custom Properties, Grid, Flexbox, `position: sticky`, inline SVG styled via CSS classes), Vanilla JavaScript ES5-compatible IIFE (`src/js/case-study-copy.js`, progressive enhancement only — 100% static operability when JS is disabled)  
**Primary Dependencies**: Zero runtime frameworks, zero UI libraries, zero preprocessors, zero build tools; Google Fonts (`Geist` weights `300;400;500;600` and `DM Mono` weights `300;400;500`) matching `src/index.html` and `src/projects/_template.html`  
**Storage**: Static repository files under `src/` (`src/projects/easyeat.html`, `src/css/case-study.css`, `src/js/case-study-copy.js`, `src/index.html`) and SDD governance docs (`docs/producto/PORTFOLIO_TRACEABILITY.md`, `README.md`); zero database or custom backend services  
**Testing**: Deterministic pre-publication 90s Render `Live Demo` reachability script + static editorial/integrity/ownership/token/HTML audit scripts + browser QA across `320px`, `360px`, `375px`, `768px`, `900px`, `1024px`, `1280px`, `1440px`, and `1920px` viewports, keyboard/screen-reader walkthroughs, clipboard/fallback/no-JS checks, and `prefers-reduced-motion` checks (detailed in [quickstart.md](quickstart.md))  
**Target Platform**: Static GitHub Pages hosting (`https://valentinocarmonas.github.io/`) publishing `src/` directly via `.github/workflows/deploy-pages.yml` (`src/.nojekyll` enabled); evergreen desktop and mobile browsers  
**Project Type**: Dependency-free two-layer static web application (Home synthesis at `/` <-> dedicated shareable case study at `/projects/easyeat.html`)  
**Performance Goals**: Evaluators distinguish `F04` leadership/authorship vs. teammate implementations in `< 60 seconds` (`SC-001`), navigate all 8 canonical blocks and identify `F06` limitations/lessons in `< 60 seconds` (`SC-005`), zero console/runtime errors, zero `404` responses (`SC-003`, `SC-004`, `SC-006`)  
**Constraints**: Strict conformance to `.specify/memory/constitution.md` `v1.2.0`, `.agents/skills/shadcn/SKILL.md`, `specs/003-projects-case-studies/plan.md`, WCAG 2.2 AA (`>= 4.5:1` text, `>= 3:1` UI boundaries, non-color-only differentiation, keyboard/focus-visible, `>= 44x44px` mobile touch targets, `prefers-reduced-motion`, zero page-level horizontal overflow), `EVIDENCE_FIRST` / `OWNERSHIP_FIRST` / `NO_HYPE` / `NO_FAKE_METRICS`, `CI`-only labeling, zero teammate personal names/handles, zero branch `029`, zero percentages outside `JaCoCo >= 80%`, English-only UI & `specs/` docs, neutral professional Spanish in `docs/producto/`  
**Scale/Scope**: 2 new source files (`src/projects/easyeat.html`, `src/js/case-study-copy.js` conditional on active `Live Demo`), 2 modified source files (`src/css/case-study.css`, `src/index.html` surgical EasyEat card #1 update only), 0 modifications to `src/css/tokens.css`/`src/css/base.css`/`src/css/projects.css`/`src/js/contact.js`/`#about`/`#profile`/`#footer`, and 2 synchronized governance docs (`docs/producto/PORTFOLIO_TRACEABILITY.md`, `README.md`)

---

## Constitution Check

*GATE: Evaluated before Phase 0 research and re-evaluated post-Phase 1 design against `.specify/memory/constitution.md` `v1.2.0`.*

| Constitutional Principle / Constraint | Pre-Research Status | Post-Design Status | Plan Compliance Evidence |
|---|---|---|---|
| **I. Verifiability & Truthfulness** (`EVIDENCE_FIRST`, `NO_HYPE`, `NO_FAKE_METRICS`) | PASS | PASS | Every EasyEat claim, spec range (`001`–`028`), `constitution.md` `v2.1.1` reference, backend security excerpt (`WebhookSignatureValidator.java`), `CI`/JaCoCo excerpt (`.github/workflows/ci.yml` + `pom.xml`), and seeded demo account was directly audited against `G12---GDSI` (`main`) and `presentacion-barcelo` (`main`). Historical snapshot percentages in `pom.xml` comments are explicitly stripped so zero percentages outside `>= 80%` appear. Workflows labeled strictly `CI` (never `CI/CD`). Zero hype wording, zero fabricated debugging narratives, zero decorative UI screenshots. |
| **II. Explicit Authorship & Ownership** (`OWNERSHIP_FIRST` / `F04`) | PASS | PASS | Block 4 renders the 9-row Team Attribution Matrix partitioning all 28 specs (`001`–`028`) with auditable verbs (`Led`, `Authored`, `Collaborated on`, `Implemented`) and explicit `Excluded · Team-owned` demarcation for the 10 teammate-implemented specs (`004`, `007`, `009`, `010`, `012`, `015`, `016`, `020`, `021`, `022`). Backend code excerpt explicitly clarifies that architectural invariants and audit are Valentino's while implementation code was produced under Spec Kit SDD. Zero teammate personal names or handles; branch `029` excluded. |
| **III. Spec-Driven Development with Human-in-the-Loop** (`F03`, Anti-Vibe-Coding) | PASS (Blocked on `SPEC-03` impl) | PASS (Blocked on `SPEC-03` impl) | Enforces explicit pre-implementation blocking gate requiring `SPEC-03` implementation closure prior to editing `src/`. All 3 key technical design branches (inline token-driven SVGs, `WebhookSignatureValidator.java` SDD-framed excerpt, compact credentials & `case-study-copy.js` modularization) were aligned with Valentino via `/grill-me` (`2026-12-15`). |
| **IV. Dependency-Free Static Architecture & Layered Navigation** | PASS | PASS | Pure `HTML5`, `Vanilla CSS`, and optional zero-dependency `Vanilla JS` (`src/js/case-study-copy.js`) isolated under `src/`. Activates the first live two-layer flow (`src/index.html#projects` <-> `src/projects/easyeat.html`) with 100% static operability when JS is disabled. English-only UI (`FR-016`). |
| **V. Accessibility, Responsiveness & Shadcn Dark Visual System** | PASS | PASS | Consumes `src/css/tokens.css` exclusively via `var()` (zero new tokens, zero hardcoded hex colors even inside inline SVGs). Verified WCAG 2.2 AA contrast (`>= 5.22:1` text/badges, `>= 5.52:1` interactive borders & SVG arrows), accessible SVG `<title>`/`<desc>`, `aria-live="polite"` quick-copy feedback, `>= 44x44px` mobile targets, `prefers-reduced-motion`, and local horizontal scroll containment for `.table-scroll`, `.cs-diagram__frame`, and `<pre>` (`FR-017`). |
| **VI. Continuous Traceability & Incremental Evolution** | PASS | PASS | Synchronizes `docs/producto/PORTFOLIO_TRACEABILITY.md` (neutral professional Spanish) and `README.md` with `SPEC-03B` decisions, 90s `Live Demo` verification outcome, and `1/9` published / `8/9` unpublished count; keeps `#footer` at `6/2` and leaves `#about` and `#profile` strictly untouched (`FR-018`). |
| **Mandatory Quality Gates (5 DoD Gates)** | PASS | PASS | All 5 constitutional DoD gates + `SPEC-03` prerequisite gate + 90s `FR-014` `Live Demo` gate map directly to executable checks in [quickstart.md](quickstart.md). |

**Gate Decision**: **PASS WITH EXPLICIT PRE-IMPLEMENTATION GATES (`SPEC-03` Prerequisite + `FR-014` 90s Live Demo Probe)** — Zero constitutional violations (Complexity Tracking empty).

---

## Project Structure

### Documentation (this feature)

```text
specs/003B-easyeat-case-study/
├── spec.md              # Approved functional specification (FR-001..FR-018 + FR-014a, SC-001..SC-007)
├── checklists/
│   └── requirements.md  # Specification quality validation checklist (16/16 pass)
├── research.md          # Phase 0 output: G12---GDSI audit, 28-spec partition, WCAG check, /grill-me decisions
├── plan.md              # This file: Phase 1 technical implementation plan (/speckit-plan)
└── quickstart.md        # Phase 1 output: 90s Live Demo probe + static/browser QA protocol
```

*Note on omitted Phase 1 artifacts*: `data-model.md` and `contracts/` are intentionally omitted because this portfolio is a dependency-free static HTML5/Vanilla CSS/Vanilla JS site with zero database, persisted backend state, or external HTTP API. All semantic HTML structures, inline SVG schemas, JS `data-*` contracts, and CSS class extensions are specified directly below. `tasks.md` is intentionally not created here (deferred to `/speckit-tasks`).

### Source Code & Repository Layout (repository root)

```text
.
├── README.md                                  # [MODIFY] Add src/projects/easyeat.html (1/9 published) and conditional src/js/case-study-copy.js to tree
├── docs/
│   └── producto/
│       └── PORTFOLIO_TRACEABILITY.md          # [MODIFY] Update header Scope/date; add SPEC-03B EasyEat decision table, 90s Live Demo outcome & 1/9 count
└── src/                                       # Static GitHub Pages deployment root (.github/workflows/deploy-pages.yml)
    ├── .nojekyll                              # [UNCHANGED]
    ├── index.html                             # [MODIFY] Surgical update to featured card #1 (EasyEat) in #projects ONLY; 8 other cards, #about, #profile, #footer UNCHANGED
    ├── css/
    │   ├── tokens.css                         # [UNCHANGED] All dark developer-first & semantic status tokens already present
    │   ├── base.css                           # [UNCHANGED]
    │   ├── projects.css                       # [PREREQUISITE: SPEC-03 / UNCHANGED] Already supports .project-card--published stretched-link pattern
    │   └── case-study.css                     # [PREREQUISITE: SPEC-03 / MODIFY] Append token-driven inline SVG (.cs-svg-*) & conditional demo credentials/quick-copy (.cs-demo-access*, .cs-copy-*) rules
    ├── js/
    │   ├── hero.js                            # [UNCHANGED]
    │   ├── scroll-reveal.js                   # [UNCHANGED]
    │   ├── contact.js                         # [UNCHANGED] Preserved untouched to guarantee zero regression on Home #contact
    │   └── case-study-copy.js                 # [ADD — CONDITIONAL ON ACTIVE LIVE DEMO] Zero-dependency reusable multi-button progressive quick-copy module
    └── projects/
        ├── _template.html                     # [PREREQUISITE: SPEC-03 / UNCHANGED] Source blueprint preserved untouched for SPEC-04/06/07
        └── easyeat.html                       # [ADD] Flagship #1 published case study (8 canonical blocks, 2 inline SVGs, 2 G12---GDSI excerpts, conditional credentials)
```

**Structure Decision**: Reuse `SPEC-03`'s `src/css/projects.css` untouched, extend `src/css/case-study.css` with reusable diagram and demo-credential primitives, embed both structured diagrams as inline token-driven `<svg>` elements inside `src/projects/easyeat.html` (creating zero files under `src/img/projects/easyeat/`), and isolate progressive quick-copy behavior in `src/js/case-study-copy.js` (loaded only when `Live Demo` is verified active).

---

## Mandatory Pre-Implementation Gates

### Gate 1 — Blocking Prerequisite: `SPEC-03` Foundation Present
Before executing any `SPEC-03B` implementation task on `src/`, verify that `003-projects-case-studies` (`SPEC-03`) has been implemented and merged into the active integration baseline (`dev/sprint/002`), confirming all four prerequisite artifacts exist:
1. `src/index.html` contains `<section class="projects" id="projects">` with all 9 verified cards (EasyEat in position #1 carrying `.project-card--featured`) and `#footer` synchronized at `6` `Currently Available` / `2` `In Development`.
2. `src/css/projects.css` exists with `.project-card--published`, `.project-card__cta::after` (`z-index: 1`), and `.project-card__external` (`z-index: 2`).
3. `src/css/case-study.css` exists with the shared two-column sticky sidebar / `<details>` TOC shell, `.table-scroll`, `.cs-ownership-table`, `.cs-decision`, `.cs-code-panel`, `.cs-diagram`, `.cs-lessons-grid`, and `.cs-footer` classes.
4. `src/projects/_template.html` exists as the authoritative structural blueprint.

### Gate 2 — Deterministic 90-Second Render `Live Demo` Verification (`FR-014`, `FR-014a`)
Before finalizing `src/projects/easyeat.html` and updating EasyEat's card in `src/index.html#projects`, execute the deterministic probe in [quickstart.md](quickstart.md) §1.2 targeting `https://easyeat-frontend.onrender.com` for up to **90 seconds** (retrying across Render free-tier cold-start wake-up):

| Probe Outcome | `src/projects/easyeat.html` | `src/index.html#projects` (Card #1 EasyEat) | `src/js/case-study-copy.js` | `PORTFOLIO_TRACEABILITY.md` |
|---|---|---|---|---|
| **Outcome A — ACTIVE** (`HTTP 2xx`/`3xx` confirmed within 90s) | Include `Live Demo ↗` in `.cs-actions` (direct link, zero modal interception) + render `Live Demo Access & Test Credentials` inside `#overview` + include `<script src="../js/case-study-copy.js" defer></script>` | Keep `Live Demo ↗` (`https://easyeat-frontend.onrender.com`) alongside `GitHub ↗` inside `.project-card__external` | Create and load `src/js/case-study-copy.js` | Record timestamped `ACTIVE (HTTP 2xx/3xx)` verification |
| **Outcome B — UNAVAILABLE** (`404`, suspended, network failure, or persistent `5xx` past 90s) | Omit `Live Demo` cleanly from `.cs-actions` + omit `Live Demo Access & Test Credentials` completely + omit `<script>` tag | Omit `Live Demo` cleanly from EasyEat's `.project-card__external` (leaving `GitHub ↗` only) | Omit `src/js/case-study-copy.js` (zero unused JS shipped) | Record timestamped `UNAVAILABLE — Live Demo & credentials omitted from Home & Case Study` |

---

## Architecture & Concrete Changes by Affected File

### 1. Dedicated Flagship Case-Study Page — `src/projects/easyeat.html` (`[ADD]`)

Derived structurally from `src/projects/_template.html` (`SPEC-03`), preserving exact landmark, heading, and class conventions while executing the full blueprint-to-published transition:

#### 1.1 `<head>` Metadata Transition (`FR-001`, `SC-007`)
- **Remove blueprint guards**: Delete `<meta name="robots" content="noindex, nofollow" />` and all `_template.html` authoring comments.
- **Set EasyEat-specific shareable metadata**:
  ```html
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description"
    content="EasyEat case study by Valentino Carmona — Multi-tenant restaurant ordering and operations platform built in Java 21, Spring Boot, and PostgreSQL by a 6-person FIUBA team across 9 Scrum sprints under Spec-Driven Development (28 Spec Kit specs)." />
  <meta name="author" content="Valentino Carmona" />
  <link rel="canonical" href="https://valentinocarmonas.github.io/projects/easyeat.html" />
  <meta property="og:title" content="EasyEat Case Study · Valentino Carmona" />
  <meta property="og:description"
    content="Multi-tenant Java 21 / Spring Boot / PostgreSQL restaurant platform built by a 6-person FIUBA team across 9 Scrum sprints under Spec-Driven Development (28 specs, GitHub Actions CI with JaCoCo >= 80% gate)." />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="https://valentinocarmonas.github.io/projects/easyeat.html" />
  <meta name="theme-color" content="#0b0b0d" />
  ```
  - **Intentional omission**: Do **not** include `<meta property="og:image">` or `<meta name="twitter:image">` (social preview imagery `MIS-03` and cross-page Open Graph auditing are deferred to `SPEC-10` / `US-R4-02`).
- **Title, Icons, Fonts & Stylesheets**:
  - `<title>EasyEat Case Study · Valentino Carmona</title>`
  - Relative favicons (`../img/favicon.svg`, `../img/favicon.png`, `../img/apple-touch-icon.png`) and Google Fonts (`DM Mono:wght@300;400;500` + `Geist:wght@300;400;500;600`).
  - Stylesheets in exact order: `../css/tokens.css`, `../css/base.css`, `../css/case-study.css`.
  - **Conditional script** *(Outcome A only)*: `<script src="../js/case-study-copy.js" defer></script>` (omitted cleanly under Outcome B).

#### 1.2 Top Navigation Strip, Hero Header & Redundant Action Bar (`FR-004`, `FR-014`)
- **Removed**: Delete `.cs-blueprint-banner` completely (`FR-001`).
- **Skip Link & Top Bar**:
  - `<a class="skip-link" href="#main-content">Skip to main content</a>`
  - `<header class="cs-topbar">` -> `.page` containing `<a class="cs-back-link" href="../index.html#projects"><span aria-hidden="true">&larr;</span><span>Back to Projects</span></a>` and context label `Valentino Carmona · Flagship Case Study`.
- **Hero Header (`<header class="cs-hero page" aria-labelledby="cs-title">`)**:
  - Non-color-only badges: `Flagship` (`.cs-badge--flagship`) + `Team · 6` (`.cs-badge--team`).
  - Single `<h1>` (`id="cs-title"`): `EasyEat`.
  - Concise factual engineering abstract (`FR-006`): Multi-tenant restaurant ordering and operations platform built in Java 21, Spring Boot, and PostgreSQL by a 6-person FIUBA GDSI team across 9 weekly Scrum sprints under Spec-Driven Development (28 Spec Kit specs `001`–`028`).
  - Verified technology stack (`<ul class="cs-stack" role="list" aria-label="Verified technology stack">`): `Java 21`, `Spring Boot`, `PostgreSQL`, `Flyway`, `Neon`, `Spring Security / JWT`, `Docker`, `Testcontainers`, `JaCoCo`, `Mercado Pago`, `React / TypeScript`, `Vitest`.
  - **Redundant Top Action Bar (`.cs-actions`, `FR-014`)**:
    - **Mandatory**: `<a class="cs-action cs-action--primary" href="https://github.com/ValentinoCarmonaS/G12---GDSI" target="_blank" rel="noopener noreferrer" aria-label="EasyEat GitHub repository">GitHub Repository <span aria-hidden="true">&#8599;</span></a>`
    - **Conditional (Outcome A only)**: `<a class="cs-action cs-action--secondary" href="https://easyeat-frontend.onrender.com" target="_blank" rel="noopener noreferrer" aria-label="EasyEat live demo on Render">Live Demo <span aria-hidden="true">&#8599;</span></a>` *(directly activatable, zero modal interception; omitted completely under Outcome B)*
    - **Cleanly omitted**: Zero `Video Walkthrough` control or placeholder (`FR-014`).

#### 1.3 Single-DOM In-Page Section Index (`.cs-shell` / `.cs-sidebar`, `FR-004`, `FR-005`)
Inside `<div class="cs-shell page">`, render `<aside class="cs-sidebar">` with `<nav class="cs-toc" aria-label="Case study sections">` -> `<details class="cs-toc-disclosure" open>` -> `<summary class="cs-toc-disclosure__summary">On this page</summary>` -> `<ol class="cs-toc__list">` listing all **8 rendered canonical blocks** in exact sequence:
1. `#overview` — `01 · Overview & Context`
2. `#problem` — `02 · Problem`
3. `#architecture` — `03 · Architecture`
4. `#ownership` — `04 · Ownership Matrix`
5. `#deep-dive` — `05 · Technical Deep Dive & Decisions`
6. `#ai-sdd` — `06 · AI/SDD Process`
7. `#testing-debugging` — `07 · Testing & Debugging`
8. `#lessons` — `08 · Lessons Learned & Limitations`

#### 1.4 Concrete Content & DOM Blueprint for the 8 Canonical Blocks (`FR-005`–`FR-015`)

##### Block 1 — `01 · Overview & Context` (`#overview`, `FR-006`, `FR-014a`)
- Delete `_template.html`'s `#template-action-notes` callout.
- Structured metadata grid (`<dl class="cs-meta-grid">`):
  - `Scope Depth`: `Flagship Case Study · #1 Lead Showcase`
  - `Context & Timeline`: `FIUBA GDSI (2026) · 9 weekly Scrum sprints (6 coding + 3 documentation)`
  - `Team & Governance`: `6-person team · 28 Spec Kit specs (001–028) · constitution.md v2.1.1`
  - `Operational Scope`: `4 roles (Diner, Chef/KDS, Counter, Admin) · Multi-tenant PostgreSQL + Mercado Pago`
- Concise situational framing paragraph (`.cs-prose`, `<= 68ch`) positioning EasyEat as both a multi-tenant Java 21 / Spring Boot / PostgreSQL backend system and a verifiable team-scale SDD showcase.
- **Conditional Sub-block — `Live Demo Access & Test Credentials` (`FR-014a`, rendered strictly under Gate 2 Outcome A; omitted completely under Outcome B)**:
  - Container: `<div class="cs-demo-access" data-copy-scope aria-labelledby="demo-access-heading">`
  - Header row: `<h3 id="demo-access-heading">Live Demo Access &amp; Test Credentials</h3>` + shared password group displaying `Shared App Password: <code class="cs-cred-value" id="cred-shared-pass">Password123</code>` paired with `<button type="button" class="cs-copy-btn" data-copy-text="Password123" data-copy-target="cred-shared-pass" data-copy-label="Shared app password" hidden>Copy password</button>`.
  - **Render Cold-Start Notice** (`.cs-demo-access__notice`, `--color-status-warning` on `--color-status-warning-dim`, `6.30:1`, non-color-only `Notice:` label): `Render Free-Tier Cold Start: Initial wake-up may take ~30–60 seconds when the service is idle. Allow the first request to finish before retrying.`
  - **4 Seeded Role Accounts Grid (`.cs-cred-grid`, 2×2 on desktop -> 1 column on `<= 680px`)**:
    1. `Diner` — `<code class="cs-cred-value" id="cred-diner">juan.comensal@gmail.com</code>` + `Copy email` button (`hidden`)
    2. `Chef / KDS` — `<code class="cs-cred-value" id="cred-chef">carlos.chef@cafeparque.com</code>` + `Copy email` button (`hidden`)
    3. `Counter` — `<code class="cs-cred-value" id="cred-counter">maria.encargada@cafeparque.com</code>` + `Copy email` button (`hidden`)
    4. `Admin` — `<code class="cs-cred-value" id="cred-admin">laura.admin@cafeparque.com</code>` + `Copy email` button (`hidden`)
  - **Mercado Pago Sandbox Test Buyer Panel (`.cs-cred-card--sandbox`)**:
    - Explicit non-color-only badge (`--color-status-warning` on `--color-status-warning-dim`): `Sandbox Test Data · Zero Real Charges`.
    - Heading: `Mercado Pago Sandbox Buyer Account`.
    - Incognito guidance note (`.cs-prose`): `Open the live demo in an incognito/private browser window to prevent Mercado Pago real-vs-test account session conflicts.`
    - Two copy rows:
      - `Username`: `<code class="cs-cred-value" id="cred-mp-user">test_user_1454509343245501984@testuser.com</code>` + `Copy username` button (`hidden`)
      - `Password`: `<code class="cs-cred-value" id="cred-mp-pass">jLTzOz0OKE</code>` + `Copy password` button (`hidden`)
  - **Shared Accessible Live Region**: `<p class="cs-copy-status" data-copy-status aria-live="polite" aria-atomic="true"></p>` (updated by `src/js/case-study-copy.js`).
  - **No-JS Resilience**: When JS is disabled, all `.cs-copy-btn[hidden]` buttons remain hidden (`display: none`), leaving clean selectable monospace `<code>` values with zero inert controls.

##### Block 2 — `02 · Problem` (`#problem`, `FR-007`)
- Concise problem narrative (`.cs-prose`) + structured constraints & objectives lists covering:
  - Coordinating four distinct operational roles (`Diner`, `Chef / KDS`, `Counter Manager`, `Restaurant Admin`) in a single multi-tenant platform with strict per-establishment isolation.
  - Maintaining transactional consistency across inventory/stock availability, temporary checkout reservations, asynchronous Mercado Pago payment notifications, and physical order handoff.
  - Preventing chaotic parallel *vibe coding*, contract drift, and merge collisions across a 6-person team executing weekly Scrum sprints.

##### Block 3 — `03 · Architecture` (`#architecture`, `FR-008`)
- Technical explanation (`.cs-prose`) describing the four role SPAs (`React / TypeScript`), `Spring Boot 3.3` (`Java 21`) modular REST API with `Spring Security / JWT` tenant scoping, `PostgreSQL` persistence governed by `Flyway` migrations on `Neon`, `Mercado Pago` Checkout Pro & webhook boundary, and `Docker` / `Render` deployment.
- **Diagram 1 — Inline Semantic `<svg>` (`<figure class="cs-diagram">`)**:
  - **Title**: `Multi-Tenant & 4-Role Operational Architecture + Mercado Pago Payment/Webhook Boundary`
  - **Canvas**: `<svg class="cs-diagram__svg" viewBox="0 0 920 430" role="img" aria-labelledby="diag-arch-title diag-arch-desc">` wrapped inside `<div class="cs-diagram__frame">`.
  - **Visual Topology (4 clean horizontal layers, flat `1px` borders, zero shadows, 100% `tokens.css` variables via `.cs-svg-*` classes)**:
    1. *Client Layer (Role-Scoped React/TS SPAs)*: 4 equal nodes (`Diner: Catalog & Tracking`, `Chef / KDS: Active Queue`, `Counter: Dispatch & 4-Digit PIN`, `Admin: Food-Cost & BI Analytics`).
    2. *API & Security Boundary (`Spring Boot · Java 21 · Docker / Render`)*: `Spring Security / JWT & Tenant Establishment Scoping` feeding core domain modules (`Catalog & Cart`, `Order & Reservation State`, `KDS / Counter Handoff`, `PaymentGatewayPort & WebhookSignatureValidator`).
    3. *Persistence Layer*: `PostgreSQL + Flyway Migrations (Neon)` storing multi-tenant establishment data, reservations, receipts, and `BYTEA` media, paired with in-memory `Caffeine` caching/rate limiting.
    4. *External Payment Boundary (Warm-Gold Accent Border)*: `Mercado Pago Checkout Pro` (`init_point` preference creation outbound; signed `x-signature` HMAC-SHA256 webhook inbound -> fail-closed validation + idempotent `@Transactional` update).
  - **Accessibility**: Informative `<title id="diag-arch-title">`, comprehensive `<desc id="diag-arch-desc">` walking through all 4 layers and data flows, and concise `<figcaption class="cs-diagram__caption">` in `DM Mono`. Zero decorative UI screenshots.

##### Block 4 — `04 · Ownership Matrix` (`#ownership`, `F04`, `FR-009`, `FR-010`)
- Keep **Variant A (Team Project Attribution Matrix)** only; delete Variant B (`.cs-solo-ownership`) and blueprint variant badges completely.
- Include a concise 1-sentence SDD transparency note directly above the table (`.cs-prose`): clarify that on EasyEat, `Implemented` denotes specifications assigned to, executed, verified, and delivered via pull request by Valentino under human-in-the-loop SDD (aligning Block 4 transparently with Excerpt 1 in Block 5), whereas Row 9 (`Excluded · Team-owned`) denotes specifications executed and delivered by the other five teammates.
- Wrapped in `.table-scroll` -> `<table class="cs-ownership-table cs-ownership-table--specs">` (explicit 5-column extension of `SPEC-03`'s 4-column table for `Spec Range`) with accessible `<caption>`, `<thead>` using `--color-text-primary` on `--color-bg-muted` (`12.19:1`), and exact **9 functional subsystem rows** partitioning all 28 merged specs (`001`–`028`) with zero teammate personal identifiers and zero unmerged branch `029`:

| # | Scope / Subsystem | Spec Range (`001`–`028`) | Attribution Verb Badge | Individual Responsibility (Valentino) | Team Deliverables / Explicit Exclusions |
|---|---|---|---|---|---|
| 1 | Scrum & SDD Technical Leadership | `001`–`028` (9 sprints) | `Led` | Led 6-person FIUBA GDSI workflow across 9 weekly sprints (6 coding + 3 documentation); governed `.specify/memory/constitution.md` (`v2.1.1`) and coordinated per-member spec assignment, branch isolation, and PR reviews. | Shared team sprint ceremonies and peer code reviews across all 6 members. |
| 2 | End-to-End Spec Kit Authorship | `001`–`028` (all 28) | `Authored` | Authored all 28 Spec Kit specification pipelines (`specify` -> `clarify` -> `plan` -> `tasks` -> `analyze` -> `tasktoissues`) establishing contracts and acceptance criteria before coding. | Code implementation of specs assigned to the other 5 teammates is explicitly excluded (see Row 9). |
| 3 | Auth, Password Recovery & Role Guards | `001`, `002` | `Collaborated on` | Co-implemented core JWT authentication, password recovery foundations, and role-based route protection establishing the shared security contract. | Shared authentication foundation maintained collaboratively with teammates. |
| 4 | Multi-Tenant Diner Catalog & Dietary Filters | `003`, `008`, `011` | `Implemented` | Implemented diner profile management, multi-tenant establishment catalog browsing, and allergen/dietary filtering endpoints and UI slices. | Excludes shopping cart (`009`), operational schedules (`010`), and pickup slots (`012`). |
| 5 | Kitchen Operations, Food-Cost & KDS Queue | `005`, `006`, `013`, `019` | `Implemented` | Implemented chef dish CRUD, recipe food-cost calculation engine, critical stock auto-pause, and the KDS active preparation queue (`019`). | Explicitly excludes counter ready-orders dispatch board (`020`), live delay adjustment (`021`), and oral anti-fraud PIN delivery (`022`). |
| 6 | Mercado Pago Checkout & Fail-Closed Webhooks | `014`, `018` | `Implemented` | Specified and delivered `PaymentGatewayPort` Checkout Pro integration, fail-closed `x-signature` HMAC-SHA256 webhook validation (`INV-08`), idempotent payment updates, and `409 ACTIVE_RESERVATION_EXISTS` handling. | Explicitly excludes individual checkout stock deduction (`015`) and payment receipt confirmation/branding (`016`). |
| 7 | Deployment, Staff Access, BI & Latency | `017`, `023`, `028` | `Implemented` | Delivered Docker/Render/Neon deployment (`017`), staff access control & admin BI analytics (`023`), and cross-cutting query/cache latency optimization (`028`). | Excludes initial RBAC staff/inventory baseline (`004`) and admin dish approval/pricing (`007`). |
| 8 | Role-Scoped UI Theme & WCAG Redesigns | `024`–`027` | `Implemented` | Implemented role-scoped visual token architecture and WCAG 2.2 AA redesign passes across role views while preserving existing API contracts and Vitest test suites. | Preserved teammates' underlying backend endpoints and frontend test suites without altering contracts. |
| 9 | Team-Implemented Functional Modules | `004`, `007`, `009`, `010`, `012`, `015`, `016`, `020`, `021`, `022` | `Excluded · Team-owned` | **Spec authorship & review only** — zero solo implementation claim. | Implemented by the other 5 teammates from Valentino's specs: RBAC staff & inventory (`004`), admin dish approval/pricing (`007`), shopping cart (`009`), operational schedules (`010`), diner pickup slots (`012`), checkout stock deduction (`015`), payment receipt confirmation & branding (`016`), counter dispatch board (`020`), live tracking delay adjustment (`021`), and 4-digit oral anti-fraud PIN delivery (`022`). |

##### Block 5 — `05 · Technical Deep Dive & Decisions` (`#deep-dive`, `FR-011`)
- Three structured `.cs-decision` cards using `<dl class="cs-decision__grid">` with explicit `Why`, `Decision`, `Trade-off`, and `Result` entries:
  1. **Decision 1 — Multi-Tenant Establishment Scoping, Flyway Governance & Latency Optimization (`003`, `008`, `011`, `028`)**: Enforcing establishment-scoped queries and versioned Flyway migrations on PostgreSQL/Neon paired with targeted query optimization and Caffeine caching to avoid cross-tenant leakage and reduce repeated read overhead on managed serverless Postgres.
  2. **Decision 2 — Decoupled Mercado Pago Checkout Pro (`PaymentGatewayPort`), Fail-Closed `x-signature` Webhooks & Idempotency (`014`, `018`)**: Isolating Mercado Pago behind `PaymentGatewayPort` (DIP with Java 21 `record` contracts), enforcing fail-closed HMAC-SHA256 `x-signature` verification (`INV-08` with 300s replay window and `MessageDigest.isEqual`), guarding `@Transactional` webhook updates against duplicate/out-of-order notifications (`ALREADY_CONFIRMED_STATUSES`, `PROTECTED_FROM_NEGATIVE_WEBHOOK`), and surfacing `409 ACTIVE_RESERVATION_EXISTS` to prevent double reservations.
  3. **Decision 3 — KDS Preparation Queue (`019`) & Operational Handoff Contracts to Counter (`020`, `022`)**: Separating kitchen active preparation state (`019`, implemented by Valentino) from counter dispatch (`020`) and 4-digit oral anti-fraud PIN verification (`022`, implemented by teammates) across explicit transactional state transitions (`READY_FOR_PICKUP`) and price-stripped counter DTOs, respecting `F04` boundaries while keeping parallel sprint integration deterministic.
- **Verifiable Repository Excerpt 1 (`.cs-code-panel`, `FR-011`)**:
  - Metadata bar (`.cs-code-panel__meta`): `easyeat/backend/src/main/java/com/easyeat/order/service/WebhookSignatureValidator.java` · `Java 21 · Spec 018 (INV-08)`
  - Transparent SDD framing caption directly above/below the panel: *Fail-closed Mercado Pago webhook signature guard (`INV-08`, Spec `018`): rejects unsigned or unconfigured payment notifications, enforces a 300-second replay window, and compares `HmacSHA256` digests in constant time — invariant specified and audited by Valentino under human-in-the-loop SDD.*
  - Concise ~26-line verbatim excerpt from `WebhookSignatureValidator.isValidSignature` (verified SHA `613efff161b6e5b6399d71e27add3c8898a3dc62`, showing blank-header/blank-secret fail-closed `return false`, `MAX_TIME_DIFF_SECONDS = 300` window check with millisecond normalization, manifest assembly, and `MessageDigest.isEqual`).

##### Block 6 — `06 · AI/SDD Process` (`#ai-sdd`, `F03`, `FR-012`)
- Remove blueprint `Optional Block` badges; render all **4 team-scale SDD sub-blocks** (`<h3>`):
  1. **Specification Flow**: Governance via `.specify/memory/constitution.md` (`v2.1.1`) driving 28 sequential specifications (`001`–`028`) through `specify` -> `clarify` -> `plan` -> `tasks` -> `analyze` -> `tasktoissues` across 9 weekly Scrum sprints.
  2. **Team Coordination & Spec Handoff**: Assigning one self-contained specification per team member per iteration, enforcing one independent branch per user story, atomic traceable commits, and pull-request validation + `CI` prior to merging into `main`.
  3. **Human-in-the-Loop Corrections**: Concrete anti-*vibe-coding* interventions — (a) halting isolated single-tier work and enforcing vertical end-to-end full-stack slices via `grill-me` human escalation; (b) auditing and remediating role design-contract WCAG 2.2 AA and anti-boilerplate defects (`024`–`027`) under `.DESIGN.md` / `/critique` while enforcing unchanged Axios API contracts and passing Vitest suites.
  4. **Verification Evidence**: Direct requirement-to-test traceability connecting Spec Kit acceptance criteria and task checklists to JUnit 5 / Testcontainers integration tests, Vitest suites, and GitHub Actions `CI` checks.
- **Diagram 2 — Inline Semantic `<svg>` (`<figure class="cs-diagram">`)**:
  - **Title**: `Scrum + Spec Kit Team-Scale SDD Pipeline`
  - **Canvas**: `<svg class="cs-diagram__svg" viewBox="0 0 920 290" role="img" aria-labelledby="diag-sdd-title diag-sdd-desc">` inside `<div class="cs-diagram__frame">`.
  - **Visual Flow (4 left-to-right stages + bottom human-in-the-loop feedback loop)**:
    1. `Constitution v2.1.1` (`.specify/memory/constitution.md` — non-negotiable invariants & quality gates)
    2. `28 Spec Kit Specs (001–028)` (`specify -> clarify -> plan -> tasks -> analyze -> tasktoissues`, authored by Valentino)
    3. `6-Person Story Handoff` (`1 spec / member / sprint` on independent story branches + `grill-me` vertical-slice escalation)
    4. `PR Review & CI Gate` (`mvn -B clean verify`, Testcontainers PostgreSQL, JaCoCo `>= 80%` `BUNDLE`, Vitest / lint / build / WCAG 2.2 AA -> merge to `main`)
  - Bottom return arrow in `--color-accent`: `Human-in-the-Loop Review & Contract Remediation Loop`.
  - **Accessibility**: `<title id="diag-sdd-title">`, `<desc id="diag-sdd-desc">`, and `<figcaption class="cs-diagram__caption">`.

##### Block 7 — `07 · Testing & Debugging` (`#testing-debugging`, `F05`, `FR-013`)
- Remove blueprint `Evidence-Adaptive Block` badge AND delete Sub-block 7C (`Step-by-Step Root-Cause Debugging`) completely with zero placeholder or "N/A" text. Render strictly **2 verified sub-blocks** (`<h3>`):
  1. **Automated Testing & `CI` Gate**:
     - Labeled strictly **`CI`** (zero `CI/CD` occurrences).
     - GitHub Actions workflow (`.github/workflows/ci.yml`) executing `mvn -B clean verify` on JDK 21 (`temurin`) with JUnit 5, Testcontainers (`PostgreSQL`), and the mandatory `jacoco-maven-plugin` `check` gate requiring `>= 80%` `COVEREDRATIO` on `LINE` and `INSTRUCTION` at `BUNDLE` scope.
     - Explicit engineering rationale prose: gating at `BUNDLE` rather than `PACKAGE` prevents shared packages (such as `com.easyeat.dish.service` across specs) from causing one feature's coverage policy to break teammates' parallel specs; `BRANCH` coverage is deliberately left ungated without citing any snapshot percentages outside the `>= 80%` rule (`FR-013`, `FR-016`, `SC-002`).
     - **Verifiable Repository Excerpt 2 (`.cs-code-panel`, `FR-013`)**:
       - Metadata bar: `.github/workflows/ci.yml & easyeat/backend/pom.xml` · `GitHub Actions CI + Maven JaCoCo Gate`
       - Concise ~26-line verified excerpt combining `backend-checks` (`mvn -B clean verify`) from `.github/workflows/ci.yml` (SHA `1e87241fe5ee530c817546781d7860c94910c347`) and the `jacoco-maven-plugin` `<rule>` (`<element>BUNDLE</element>`, `LINE >= 0.80`, `INSTRUCTION >= 0.80`) + `<excludes>` from `easyeat/backend/pom.xml` (SHA `62283a360d58d294ce380949b858d6a3bd45e182`). **Strict guard**: historical XML comment lines 173–185 of `pom.xml` containing other percentages MUST NOT be included.
  2. **Pull-Request Contract & Quality Verification**:
     - `frontend-checks` CI job (`Node 20`, `npm ci`, `npm run lint --if-present`, `npm test --if-present` running Vitest + React Testing Library suites, `npm run build`).
     - Role-scoped WCAG 2.2 AA and visual critique verification enforced before pull-request merge alongside preserved Axios API contracts.

##### Block 8 — `08 · Lessons Learned & Limitations` (`#lessons`, `F06`, `FR-015`)
- Structured `.cs-lessons-grid` (two side-by-side panels on desktop, stacking cleanly at `<= 680px`):
  - **Panel 1 — Verified System Limitations & Known Trade-offs** (subtle `--color-status-warning` header cue + explicit text):
    1. **4–5 second polling instead of WebSockets/SSE**: Kitchen KDS, counter dispatch (`4s`), and diner live tracking (`5s`) rely on HTTP polling, trading lower operational complexity on Render free tier for slight update latency and steady periodic reads.
    2. **Render free-tier cold starts**: Idle containers sleep and incur ~30–60 seconds of initial wake-up latency.
    3. **PostgreSQL `BYTEA` binary media storage**: User avatars and restaurant logos are persisted as `BYTEA` columns in PostgreSQL rather than dedicated object storage (e.g., S3/R2), simplifying deployment at the expense of database storage bloat and backup weight.
    4. **`CI` without automated continuous deployment**: GitHub Actions automates verification (`mvn -B clean verify`, lint, Vitest, build), while deployment remains outside an automated continuous deployment pipeline.
  - **Panel 2 — Team-Scale SDD Coordination Lessons (6 Developers · 9 Sprints)**:
    1. **Centralized specification-authoring bottleneck**: Authoring all 28 Spec Kit specs (`001`–`028`) ensured architectural consistency and prevented *vibe coding*, but created a single-author throughput bottleneck before teammates could start parallel implementation branches.
    2. **Cross-branch integration friction in parallel weekly sprints**: Even with per-story branch isolation and shared constitution rules, concurrent features touching shared backend packages (`order`, `dish`) and Flyway migration numbering required deliberate sequencing, contract clarity, and `BUNDLE`-scoped CI gating.

#### 1.5 Compact Closing Footer (`FR-004`)
- `<footer class="cs-footer" aria-label="Case study footer">` inside `.page`:
  - `.cs-footer__nav`: `<a class="cs-footer__nav-link" href="../index.html#projects">&larr; Back to Projects</a>` + `<a class="cs-footer__nav-link" href="../index.html#contact">Jump to Contact &rarr;</a>`.
  - `.cs-footer__meta`: concise identity (`Valentino Carmona · Backend Software Engineering · AI-Assisted SDD`) + `GitHub`, `LinkedIn`, `Email` links.
  - Strictly omits Home's `Portfolio Status` map.

---

### 2. Shared Case-Study Stylesheet Extensions — `src/css/case-study.css` (`[MODIFY]`)

Append three self-contained, 100% token-driven (`var(--...)`) sections to `src/css/case-study.css` (zero hardcoded hex/rgb/hsl colors, zero raw pixel font-sizes/radii/borders, zero raw numeric font-weights/letter-spacing, zero drop shadows):

1. **Inline Semantic SVG Diagram Primitives (`.cs-diagram__svg`, `.cs-svg-*`)**:
   - `.cs-diagram__frame`: `overflow-x: auto; max-width: 100%; padding: var(--space-4); background-color: var(--color-bg-raised);`
   - `.cs-diagram__svg`: `display: block; width: 100%; min-width: 34rem; height: auto;` (ensures legible typography via local horizontal scroll inside `.cs-diagram__frame` on `320px`–`480px` phones and seamless responsive fit on tablet/desktop/ultrawide, with zero page-level overflow).
   - Token-bound SVG classes (consuming existing `src/css/tokens.css` variables exclusively):
     - `.cs-svg-layer`: `fill: var(--color-bg-base); stroke: var(--rule-color); stroke-width: var(--rule-width);`
     - `.cs-svg-node`: `fill: var(--color-bg-raised); stroke: var(--color-text-secondary); stroke-width: var(--rule-width);`
     - `.cs-svg-node--accent`: `fill: var(--color-accent-dim); stroke: var(--color-accent); stroke-width: var(--rule-width);`
     - `.cs-svg-node--muted`: `fill: var(--color-bg-muted); stroke: var(--rule-color); stroke-width: var(--rule-width);`
     - `.cs-svg-kicker`: `font-family: var(--font-mono); font-size: var(--text-xs); font-weight: var(--weight-medium); letter-spacing: var(--tracking-wide); fill: var(--color-accent);`
     - `.cs-svg-title`: `font-family: var(--font-sans); font-size: var(--text-sm); font-weight: var(--weight-semibold); fill: var(--color-text-primary);`
     - `.cs-svg-sub`: `font-family: var(--font-mono); font-size: var(--text-xs); font-weight: var(--weight-regular); fill: var(--color-text-secondary);` *(used strictly on `--color-bg-base` / `--color-bg-raised` nodes `>= 5.52:1`, never on `--color-bg-muted`)*
     - `.cs-svg-sub--light`: `font-family: var(--font-mono); font-size: var(--text-xs); font-weight: var(--weight-regular); fill: var(--color-text-primary);` *(used whenever a node background is `--color-bg-muted`, `12.19:1`)*
     - `.cs-svg-edge`: `fill: none; stroke: var(--color-text-secondary); stroke-width: var(--rule-width);`
     - `.cs-svg-edge--accent`: `fill: none; stroke: var(--color-accent); stroke-width: calc(var(--rule-width) * 1.5);`
2. **5-Column Spec-Indexed Ownership Matrix Extension (`.cs-ownership-table--specs`)**:
   - `.cs-ownership-table--specs`: `min-width: 44rem;` (extends `SPEC-03`'s base `36rem` 4-column table cleanly when a 5th `Spec Range` column is present, preventing cramped wrapping while preserving local `.table-scroll` overflow containment).
   - `.cs-ownership-spec-range`: `font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text-primary); white-space: nowrap;` (scannable monospace formatting for `001`–`028` spec ranges; allow controlled wrapping only on the 10-spec exclusion list via `white-space: normal; min-width: 9rem;`).
3. **Conditional Demo Access & Progressive Quick-Copy Primitives (`.cs-demo-access*`, `.cs-cred-*`, `.cs-copy-*`)**:
   - `.cs-demo-access`: elevated panel (`background-color: var(--color-bg-raised); border: var(--rule-width) solid var(--rule-color); border-radius: var(--radius-md); padding: var(--space-5); display: flex; flex-direction: column; gap: var(--space-4); min-width: 0;`).
   - `.cs-demo-access__notice`: compact warning callout (`background-color: var(--color-status-warning-dim); border: var(--rule-width) solid var(--color-status-warning); border-radius: var(--radius-sm); padding: var(--space-3) var(--space-4); color: var(--color-status-warning); font-family: var(--font-mono); font-size: var(--text-xs); line-height: var(--leading-normal);`, `6.30:1`).
   - `.cs-cred-grid`: `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-3);` collapsing to `1fr` at `<= 680px`.
   - `.cs-cred-card`: `background-color: var(--color-bg-base); border: var(--rule-width) solid var(--rule-color); border-radius: var(--radius-sm); padding: var(--space-3) var(--space-4); display: flex; flex-direction: column; gap: var(--space-2); min-width: 0;`.
   - `.cs-cred-card--sandbox`: adds `border-color: var(--color-accent);` plus explicit non-color-only `.cs-cred-sandbox-badge` (`--color-status-warning` on `--color-status-warning-dim`).
   - `.cs-cred-value`: `font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text-primary); overflow-wrap: anywhere; user-select: all;`.
   - `.cs-copy-btn`: mirrors `.contact__copy-btn` (`min-height: 2rem` desktop, `min-height: 2.75rem` at `<= 680px` / `hover: none` / `pointer: coarse`; `border: var(--rule-width) solid var(--color-text-secondary); border-radius: var(--radius-sm); color: var(--color-text-primary); font-family: var(--font-mono); font-size: var(--text-xs); text-transform: uppercase;`). Explicit `[hidden] { display: none; }`, `:hover`/`:focus-visible`, `:active`, `[data-copy-state="copied"]` (`--color-accent` on `--color-accent-dim`), and `[data-copy-state="fallback"]` (`--color-text-primary` on `--color-bg-muted`).
   - `.cs-copy-status`: `min-height: 1.25rem; font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text-secondary);` with `[data-status-type="copied"]` (`--color-accent`) and `[data-status-type="fallback"]` (`--color-text-primary` + left border `--color-text-secondary`).
   - Extend `@media (prefers-reduced-motion: reduce)` in `src/css/case-study.css` to disable transitions on `.cs-copy-btn`.

---

### 3. Reusable Progressive Quick-Copy Module — `src/js/case-study-copy.js` (`[ADD — Conditional on Outcome A]`)

Zero-dependency IIFE mirroring `src/js/contact.js` without modifying `src/js/contact.js`:
- **Activation**: Runs on `DOMContentLoaded` (or immediately if `readyState !== "loading"`). Queries all `[data-copy-scope]` containers; exits cleanly with zero errors if none exist.
- **Progressive Reveal**: Reveals every `<button class="cs-copy-btn" data-copy-text="...">` inside the scope by setting `button.hidden = false` (zero dead buttons when JS is disabled).
- **Clipboard Copy + Race-Condition Guard**:
  - Uses a WeakMap/closure per-button timer and monotonic sequence counter (`copySeq`) so rapid repeated clicks on the same or different credential buttons never collide or stack announcements.
  - Checks `navigator.clipboard && typeof navigator.clipboard.writeText === "function" && window.isSecureContext !== false`.
  - On success: sets `data-copy-state="copied"` on the button, updates button label to `"Copied"` (preserving original label in `data-default-label`), sets `data-status-type="copied"` on `[data-copy-status]` and announces `"<data-copy-label> copied to clipboard"` inside `[data-copy-status]` (`aria-live="polite"`) using the `requestAnimationFrame` clear-and-set tick, and resets that button (plus clears `data-status-type` when the active sequence matches) after `2500ms`.
  - On unavailable Clipboard API or rejected permission (fallback): selects the text inside `document.getElementById(button.getAttribute("data-copy-target"))` via `window.getSelection()` + `document.createRange()`, sets `data-copy-state="fallback"` on the button, updates button label to `"Copy manually"`, sets `data-status-type="fallback"` on `[data-copy-status]`, and announces `"Automatic copy unavailable. Select and copy <data-copy-label> above."` (zero deprecated `document.execCommand`).

---

### 4. Home `Projects` Featured Card #1 Surgical Update — `src/index.html` (`[MODIFY]`)

Modify **strictly** EasyEat's `<article>` (position #1 inside `<section class="projects" id="projects">`):

- **Class transition**: Change `project-card--unpublished` -> `project-card--published` (retaining `project-card project-card--flagship project-card--featured reveal-up`).
- **Footer CTA transition (`FR-002`)**: Replace `<span class="project-card__status">...</span>` with:
  ```html
  <a class="project-card__cta" href="projects/easyeat.html"
    aria-label="Read EasyEat case study">
    <span>Read case study</span>
    <span aria-hidden="true">&rarr;</span>
  </a>
  ```
- **Stretched-link & zero-double-navigation contract (inherited from `SPEC-03` `src/css/projects.css`)**:
  - `.project-card__cta::after` covers `<article>` at `z-index: 1`.
  - `.project-card__external` (`GitHub ↗` and conditional `Live Demo ↗`) remains a sibling container at `position: relative; z-index: 2;` — zero nested `<a>` tags, zero simultaneous navigation when clicking or keyboard-activating `GitHub` or `Live Demo`.
- **`Live Demo` synchronization (`FR-014`)**:
  - Under **Gate 2 Outcome A**: keep `<a class="project-card__ext-link" href="https://easyeat-frontend.onrender.com" target="_blank" rel="noopener noreferrer" aria-label="EasyEat live demo">...</a>` alongside `GitHub`.
  - Under **Gate 2 Outcome B**: delete EasyEat's `Live Demo` `<a>` cleanly so both Home and `easyeat.html` match 100%.
- **Strict Non-Modification Guard (`FR-003`, `FR-018`)**:
  - Zero edits to the 8 remaining project cards (`RoomRTC`, `Engineering Portfolio`, `PSA & PMTool`, `Balatro Clone`, `Balatro Web`, `API-CRUD`, `Real-Time Chat`, `Sokoban` — all remain `.project-card--unpublished` with `Case study coming soon` and zero 404s).
  - Zero edits to `#footer` (remains `6` navigable `Currently Available` links + `2` non-interactive `In Development` indicators).
  - Zero edits to `#about` (`SPEC-05`) or `#profile` (`SPEC-09`).

---

### 5. Governance & Documentation Synchronization (`FR-018`, Constitution Principle VI)

1. **`docs/producto/PORTFOLIO_TRACEABILITY.md`** *(neutral professional Spanish)*:
   - Update header `Scope actual` to note `CASO DE ESTUDIO: EASYEAT (1/9 publicados)` and update `Ultima actualizacion`.
   - Under Section 3 (`REGISTRO DE DECISIONES DE DISENO`):
     - Update the `PROJECTS (Section 04)` table row for publication status to `1/9 publicados (EasyEat en src/projects/easyeat.html) · 8/9 en estado no navegable (Case study coming soon)`.
     - Add a dedicated table **`CASO DE ESTUDIO: EASYEAT (SPEC-03B — src/projects/easyeat.html)`** documenting:
       - Derivacion desde `src/projects/_template.html` (eliminacion de `noindex, nofollow` y banner de blueprint; `<link rel="canonical">` y Open Graph solo texto, difiriendo `og:image`/`MIS-03` a `SPEC-10`).
       - Diagramas estructurados: 2 `<svg>` inline semanticos consumiendo tokens de `src/css/tokens.css` (arquitectura multi-tenant/4 roles + pipeline Scrum/Spec Kit), sin capturas decorativas de UI.
       - Matriz `F04`: 9 filas por subsistema particionando las 28 specs (`001`–`028`), separando liderazgo/autoria de specs y 18 specs implementadas/co-implementadas frente a 10 specs excluidas implementadas por companeros; cero nombres propios y exclusion de rama `029`.
       - Extractos verificables de `G12---GDSI`: `WebhookSignatureValidator.java` (enmarcado con honestidad SDD como invariante `INV-08` especificado y auditado) y combinacion `.github/workflows/ci.yml` + regla JaCoCo `BUNDLE >= 80%` de `easyeat/backend/pom.xml` (sin otros porcentajes ni `CI/CD`).
       - Compuerta deterministica de 90s sobre `https://easyeat-frontend.onrender.com`: resultado verificado (`ACTIVE` o `UNAVAILABLE`) y sincronizacion Home/Case Study + bloque condicional `Live Demo Access & Test Credentials` con `src/js/case-study-copy.js`.
   - Confirm `FOOTER` stays at `6/2`, `ABOUT` untouched, and `ENGINEERING PROFILE` untouched.
2. **`README.md`**:
   - Update `Structure` tree under `src/` to list `src/projects/easyeat.html` (`EasyEat Flagship case study — 1/9 published`) and (under Outcome A) `src/js/case-study-copy.js` (`Progressive quick-copy for case-study demo credentials`).

---

## Verification Strategy Mapped to `SC-001`–`SC-007` & Edge Cases

Full executable commands and browser inspection steps are documented in [quickstart.md](quickstart.md):

| Success Criterion / Edge Case | Verification Method | Pass Condition |
|---|---|---|
| **`SC-001`** (<60s `F04` audit, 0 teammate names, 0 confusion) | Static `001`–`028` coverage audit + teammate-name/branch-`029` scan + browser scan of `#ownership` (`1280px` & `375px`) | All 28 specs (`001`–`028`) partitioned cleanly into 9 rows (`18` personal/collaborative + `10` explicitly excluded team-implemented); 0 teammate names/handles; 0 branch `029` references. |
| **`SC-002`** (2 diagrams + 2 `G12---GDSI` excerpts + `F03`/`F05` truthfulness) | Static SVG/excerpt/anti-hype/percentage scan + browser review of Blocks 3, 5, 6, 7 | Both inline SVGs (`<title>`, `<desc>`, `<figcaption>`) and both verified excerpts (`WebhookSignatureValidator.java` + `ci.yml`/`pom.xml` JaCoCo `>= 80%` `BUNDLE`) render cleanly; 0 `CI/CD`, 0 UI screenshots, 0 fabricated debugging sub-block, 0 percentages outside `>= 80%`. |
| **`SC-003`** (Home <-> EasyEat navigation, 0 double nav, 8 cards anti-404) | Static nested-`<a>` check + Home card state count + browser click/keyboard test on `#projects` | Card #1 (`EasyEat`) opens `/projects/easyeat.html` via surface or `Read case study →`; `GitHub` / `Live Demo` open ONLY external destination (0 double navigation); 8 other cards remain `.project-card--unpublished` with `Case study coming soon` and 0 404s. |
| **`SC-004`** (90s `Live Demo` gate, Home/Case sync, quick-copy & no-JS fallback) | Deterministic 90s HTTP probe script + dual-layer link consistency check + browser clipboard, permission-denied fallback & no-JS checks | `GitHub` resolves `2xx`/`3xx`; `Video Walkthrough` absent; `Live Demo` & `Live Demo Access & Test Credentials` strictly synchronized with 90s probe outcome across BOTH pages; when active, cold-start notice + 4 roles + MP sandbox buyer copy cleanly with `aria-live` feedback and degrade to selectable plain text without JS. |
| **`SC-005`** (8-block TOC, top/bottom return, `Contact` jump, `F06` candid reflection) | Browser walkthrough of `/projects/easyeat.html` + anti-hype scan | All 8 TOC anchors land on matching sections; top & bottom return links land on `/index.html#projects`; footer jump lands on `/index.html#contact`; `F06` presents all 4 verified system limitations + 2 team-SDD lessons with 0 hype adjectives. |
| **`SC-006`** (Zero page overflow, WCAG 2.2 AA, keyboard, reduced-motion, no-JS) | Multi-viewport script (`320px`–`1920px`) + token compliance scan + keyboard/focus/contrast/reduced-motion/no-JS browser QA | `scrollWidth <= clientWidth` across all 9 viewports (`.table-scroll`, `.cs-diagram__frame`, `<pre>` contain overflow locally); 0 hardcoded visual literals; 0 WCAG 2.2 AA failures; 0 console errors; 100% static operability without JS. |
| **`SC-007`** (Governance sync & blueprint-to-published metadata transition) | Static metadata & diff audit on `easyeat.html`, `index.html`, `PORTFOLIO_TRACEABILITY.md`, `README.md` | Zero `noindex, nofollow`, zero `.cs-blueprint-banner`, valid `<title>`/`description`/`canonical`/`og:title`/`og:description` (no `og:image`); `Footer` at `6/2`, `#about` and `#profile` untouched; `PORTFOLIO_TRACEABILITY.md` & `README.md` 100% synchronized (`1/9` published, `8/9` unpublished). |

---

## Complexity Tracking

*Empty — zero constitutional violations require justification.*
