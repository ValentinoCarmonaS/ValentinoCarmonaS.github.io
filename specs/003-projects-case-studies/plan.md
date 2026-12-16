# Implementation Plan: Projects Showcase Section and Reusable Case-Study Page Template

**Branch**: `003-projects-case-studies` | **Date**: 2026-12-14 | **Spec**: [spec.md](spec.md)  
**Input**: Feature specification from `specs/003-projects-case-studies/spec.md` (`US-R2-01`, `US-R2-02`, Release R2 · Activity `A03` · Scope: `F01`–`F06`)  
**Research Basis**: [research.md](research.md)

---

## Summary

Implement the two foundational Release R2 building blocks in strict compliance with `.specify/memory/constitution.md` (`v1.2.0`), `.agents/skills/shadcn/SKILL.md`, and `FR-001`–`FR-020`:

1. **Home `#projects` Section (`US-R2-01`)**: Insert `<section class="projects" id="projects">` into `src/index.html` immediately after `#profile` and before `#education`, rendering all 9 verified projects in fixed priority order with zero interactive filters under a **Dual Grid Tonal + Featured Lead Card** architecture (`Flagship Case Studies`: `EasyEat` featured full-width lead card on top + 2×2 raised grid below for `RoomRTC`, `Engineering Portfolio`, `PSA & PMTool`, and `Balatro Clone`, all with restrained warm-gold accent bar; `Personal Backend Projects`: 2×2 base-canvas grid). Each card exposes strictly 6 compact synthesis elements, direct external links (`GitHub` mandatory; `Live Demo` only when verified), and a **zero-JavaScript** accessible stretched-link architecture ready for published cards (`SPEC-03B` / `SPEC-04+`) while displaying a truthful non-navigable `Case study coming soon` status across all 9 cards upon closing `SPEC-03` (zero 404s, zero nested interactive elements).
2. **Reusable Case-Study Page Blueprint (`US-R2-02`)**: Deliver a shared modular stylesheet (`src/css/case-study.css`) and a standalone, unlinked, `noindex, nofollow` reference template (`src/projects/_template.html`) demonstrating the shareable URL structure, top return control to `../index.html#projects`, redundant conditional action bar (`GitHub`, optional `Live Demo`, optional `Video Walkthrough`), pure HTML/CSS sticky desktop / `<details>` mobile in-page section index, all 8 canonical `F01`–`F06` semantic blocks (including visible Team and 100% Individual `Ownership Matrix` variants, strictly optional `AI/SDD Process`, evidence-adaptive `Testing & Debugging`, `Why / Decision / Trade-off / Result` decision records, code and diagram containers with local overflow containment), and compact closing footer (`Projects` return + `Contact` jump, omitting `Portfolio Status`).
3. **Mandatory Pre-Implementation URL Gate (`FR-007`) & Traceability Sync (`FR-017`, `FR-018`)**: Enforce a blocking pre-implementation verification gate requiring Valentino to manually supply and confirm the remaining 7 projects' real GitHub and Live Demo URLs (`EasyEat` and `Engineering Portfolio` are already recorded below) before editing `src/index.html#projects`, synchronize `#footer` (`6` navigable `Currently Available` links + `2` non-interactive `In Development` indicators), keep `#about` untouched until `SPEC-05`, and update `docs/producto/PORTFOLIO_TRACEABILITY.md` and `README.md`.

---

## Technical Context

**Language/Version**: HTML5, Vanilla CSS (CSS Custom Properties, Grid, Flexbox, `position: sticky`, `:has()` progressive enhancement with full fallback), Zero new JavaScript modules (`src/js/scroll-reveal.js` reused untouched on Home; zero JS required on case-study pages)  
**Primary Dependencies**: Zero runtime frameworks, zero UI libraries, zero preprocessors, zero build tools; Google Fonts (`Geist` weights `300;400;500;600` and `DM Mono` weights `300;400;500`) loaded consistently across `src/index.html` and `src/projects/_template.html`  
**Storage**: Static repository files under `src/` (`src/index.html`, `src/css/*.css`, `src/projects/_template.html`) and SDD documentation (`docs/producto/PORTFOLIO_TRACEABILITY.md`, `README.md`); zero database or backend services  
**Testing**: Deterministic static verification scripts (catalog completeness, anti-hype, `F04`/`F03`/`CI`-only checks, token compliance, zero nested `<a>`, `noindex` & unlinked blueprint verification, zero placeholder URLs) + browser/viewport QA across `320px`, `360px`, `375px`, `768px`, `900px`, `1024px`, `1280px`, `1440px`, and `1920px`, plus keyboard/screen-reader, no-JS, and reduced-motion audits (detailed in [quickstart.md](quickstart.md))  
**Target Platform**: Static web hosting on GitHub Pages (`https://valentinocarmonas.github.io/`) publishing `src/` via `.github/workflows/deploy-pages.yml` (`src/.nojekyll` enabled); evergreen desktop and mobile browsers  
**Project Type**: Dependency-free two-layer static web application (Home synthesis at `/` + dedicated shareable case studies at `/projects/<slug>.html`)  
**Performance Goals**: Home 9-project two-tier & collaboration comprehension in `< 30 seconds` (`SC-001`), case-study blueprint structural comprehension in `< 60 seconds` (`SC-004`), zero console errors, zero `404` internal/external links (`SC-002`, `SC-003`, `SC-007`)  
**Constraints**: Strict conformance to `.specify/memory/constitution.md` `v1.2.0`, `.agents/skills/shadcn/SKILL.md`, `DESIGN.md`, `docs/producto/evidencia-y-reglas.md`, WCAG 2.2 AA (`>= 4.5:1` text, `>= 3:1` interactive boundaries, non-color-only differentiation, keyboard/focus-visible, `>= 44x44px` mobile touch targets, `prefers-reduced-motion`, zero page-level horizontal overflow), mandatory `FR-007` external URL verification gate prior to implementation, English-only website UI & `specs/` docs, neutral professional Spanish under `docs/producto/`  
**Scale/Scope**: 2 modified source files (`src/index.html`, `src/css/base.css`), 3 new source files (`src/css/projects.css`, `src/css/case-study.css`, `src/projects/_template.html`), 0 new JS files, 0 modifications to `src/css/tokens.css`/`src/js/*`/`#about`/`#profile` (`Testcontainers` deferred to `SPEC-09`), and 2 synchronized repository documents (`docs/producto/PORTFOLIO_TRACEABILITY.md`, `README.md`)

---

## Constitution Check

*GATE: Evaluated before Phase 0 research and re-evaluated post-Phase 1 design against `.specify/memory/constitution.md` `v1.2.0`.*

| Constitutional Principle / Constraint | Pre-Research Status | Post-Design Status | Plan Compliance Evidence |
|---|---|---|---|
| **I. Verifiability & Truthfulness** (`EVIDENCE_FIRST`, `NO_HYPE`, `NO_FAKE_METRICS`) | PASS (with `FR-007` Gate) | PASS (with `FR-007` Gate) | All 9 Home card summaries derive strictly from `docs/producto/evidencia-y-reglas.md`, `valentino_carmona_cv.pdf`, and owner-authorized verification of `ValentinoCarmonaS/G12---GDSI` (`EasyEat`) with zero hype adjectives, verified metrics only, `CI`-only labeling, and zero retroactive `F03` attribution. `_template.html` uses strictly neutral bracketed placeholders. Blocking `FR-007` gate prevents publishing unverified URLs. |
| **II. Explicit Authorship & Ownership** (`OWNERSHIP_FIRST` / `F04`) | PASS | PASS | Every Home card states `Individual` or `Team` (`Team · 6`, `Team · 4`, `Team`, `Team · 5`). EasyEat separates Valentino's SDD leadership/spec authoring & assigned implementations from teammates' work; RoomRTC excludes WSS/TLS/JWT/DTLS/SRTP/AES/HMAC/replay; PSA & PMTool avoids "Led". `_template.html` encodes both Team Attribution Matrix (auditable verbs + exclusions) and Solo-Ownership variants structurally. |
| **III. Spec-Driven Development with Human-in-the-Loop** (`F03`, Anti-Vibe-Coding) | PASS | PASS | Executes sequentially after Release R1 (`SPEC-01`, `SPEC-02`) closure. All layout, interaction, template, and URL-gate decisions were explicitly confirmed with Valentino via `/grill-me` (including an interactive 5-proposal visual comparator) prior to plan finalization. |
| **IV. Dependency-Free Static Architecture & Layered Navigation** | PASS | PASS | Pure `HTML5` and `Vanilla CSS` isolated under `src/` with zero frameworks, zero build step, and zero new JS dependencies. Establishes the exact two-layer navigation contract (`src/index.html#projects` <-> `src/projects/<slug>.html`). English-only UI (`FR-019`). |
| **V. Accessibility, Responsiveness & Shadcn Dark Visual System** | PASS | PASS | Consumes `src/css/tokens.css` exclusively via `var()` (zero new tokens, zero hardcoded literals). All text/badge/border pairs mathematically verified for WCAG 2.2 AA (`>= 5.22:1` text/badges, `>= 5.52:1` interactive borders; `4.17:1` `secondary`-on-`muted` explicitly avoided). Full keyboard operability, `>= 44x44px` mobile targets, `prefers-reduced-motion`, and local overflow containment for code/tables/diagrams (`FR-015`, `FR-020`). |
| **VI. Continuous Traceability & Incremental Evolution** | PASS | PASS | Synchronizes `#footer` (`6` navigable / `2` in development), leaves `#about` untouched until `SPEC-05`, and updates `docs/producto/PORTFOLIO_TRACEABILITY.md` and `README.md` (`FR-017`, `FR-018`). |
| **Mandatory Quality Gates (5 DoD Gates)** | PASS | PASS | All five constitutional gates + the `FR-007` URL verification gate are mapped into executable checks in [quickstart.md](quickstart.md). |

**Gate Decision**: **PASS WITH PRE-IMPLEMENTATION GATE (`FR-007`)** — Zero constitutional violations (Complexity Tracking empty). Implementation of `src/index.html#projects` cards is explicitly gated on completing the External URL Verification Registry below.

---

## Project Structure

### Documentation (this feature)

```text
specs/003-projects-case-studies/
├── spec.md              # Approved functional specification (FR-001..FR-020, SC-001..SC-007)
├── checklists/
│   └── requirements.md  # Specification quality validation checklist
├── research.md          # Phase 0 output: baseline audit, WCAG contrast math, resolved /grill-me decisions
├── plan.md              # This file: Phase 1 technical implementation plan (/speckit-plan)
└── quickstart.md        # Phase 1 output: end-to-end verification & acceptance QA protocol
```

*Note on omitted Phase 1 artifacts*: `data-model.md` and `contracts/` are intentionally omitted because this repository is a dependency-free static HTML5/Vanilla CSS site with zero database, persisted runtime state, or HTTP API surface. All semantic DOM contracts, CSS class structures, and authoring rules are specified directly below. `tasks.md` is intentionally not created here (deferred to `/speckit-tasks`).

### Source Code & Repository Layout (repository root)

```text
.
├── README.md                                  # [MODIFY] Add projects.css, case-study.css, projects/_template.html to tree; check [x] Projects (6/8)
├── docs/
│   └── producto/
│       └── PORTFOLIO_TRACEABILITY.md          # [MODIFY] Update Scope/date, add Projects & Case-Study Template tables, sync live Footer links & MIS-01 path
└── src/                                       # Static GitHub Pages deployment root (.github/workflows/deploy-pages.yml)
    ├── .nojekyll                              # [UNCHANGED] Enables direct serving of src/projects/_template.html
    ├── index.html                             # [MODIFY] Link css/projects.css; insert #projects between #profile and #education; update #footer (6/2); #about untouched
    ├── css/
    │   ├── tokens.css                         # [UNCHANGED] All visual & semantic status primitives already centralized
    │   ├── base.css                           # [MODIFY] Add .projects__grain to shared grain overlay selector only
    │   ├── hero.css                           # [UNCHANGED]
    │   ├── about.css                          # [UNCHANGED]
    │   ├── profile.css                        # [UNCHANGED]
    │   ├── projects.css                       # [ADD] Section #projects — Dual Grid Tonal, non-color-only badges, zero-JS stretched-link pattern
    │   ├── case-study.css                     # [ADD] Shared stylesheet for src/projects/_template.html and all future src/projects/<slug>.html pages
    │   ├── education.css                      # [UNCHANGED]
    │   ├── contact.css                        # [UNCHANGED]
    │   └── footer.css                         # [UNCHANGED] Existing .footer__status-link styles already support 6/2 counts
    ├── js/
    │   ├── hero.js                            # [UNCHANGED]
    │   ├── scroll-reveal.js                   # [UNCHANGED] Automatically observes .reveal-up inside #projects
    │   └── contact.js                         # [UNCHANGED]
    └── projects/
        └── _template.html                     # [ADD] Standalone noindex internal reference blueprint covering F01–F06 (unlinked from Home)
```

**Structure Decision**: Follow Constitution `v1.2.0` strictly by placing all new public and reference web artifacts under `src/` (`src/css/projects.css`, `src/css/case-study.css`, `src/projects/_template.html`) with zero new JavaScript files (`src/js/projects.js` is intentionally omitted per Decision 2 in [research.md](research.md)).

---

## Mandatory Pre-Implementation Gate: External URL Verification Registry (`FR-007`)

> **BLOCKING GATE BEFORE IMPLEMENTING `src/index.html#projects`**:  
> Per `FR-007`, `SC-002`, and owner decisions during `/grill-me` & `/speckit-clarify` (`2026-12-13` & `2026-12-14`), `EasyEat` and `Engineering Portfolio` have verified URLs recorded below, while the remaining 7 projects have intentionally blank fill-in slots. **Implementation tasks that populate `src/index.html#projects` MUST NOT invent, guess, commit placeholder URLs, or query GitHub MCP for those 7 projects.** Before implementing live project cards, Valentino MUST manually supply and confirm every `[FILL_VERIFIED_GITHUB_URL]` and `[FILL_VERIFIED_LIVE_DEMO_URL_OR_NONE]` cell below. All exposed external URLs (all 9 `GitHub` repositories and all owner-confirmed `Live Demo` deployments) MUST return a non-`404` response during QA (`2xx`/`3xx` required on `GitHub`; `2xx`/`3xx` or sleeping/paused Render free-tier `503` permitted on `Live Demo`; any `404` blocks closure).

| # | Canonical Display Name | Tier & Collaboration | Future Case-Study Slug (`SPEC-03B`/`04`/`06`/`07`) | Verified `GitHub` Repository URL *(Mandatory — 9/9)* | Verified `Live Demo` URL *(Conditional — `NONE` omits button)* | Verification Status |
|---:|---|---|---|---|---|---|
| 1 | `EasyEat` | `Featured Flagship` · `Team · 6` | `projects/easyeat.html` | `https://github.com/ValentinoCarmonaS/G12---GDSI` | `https://easyeat-frontend.onrender.com` | **VERIFIED** *(owner-confirmed Render deploy; `503`/sleeping permitted in local QA)* |
| 2 | `RoomRTC` | `Flagship` · `Team · 4` | `projects/roomrtc.html` | `[FILL_VERIFIED_GITHUB_URL]` | `[FILL_VERIFIED_LIVE_DEMO_URL_OR_NONE]` | `PENDING_OWNER_INPUT` |
| 3 | `Engineering Portfolio` | `Flagship` · `Individual` | `projects/engineering-portfolio.html` | `https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io` | `https://valentinocarmonas.github.io/` | **VERIFIED** |
| 4 | `PSA & PMTool` | `Flagship` · `Team` | `projects/psa-pmtool.html` | `[FILL_VERIFIED_GITHUB_URL]` | `[FILL_VERIFIED_LIVE_DEMO_URL_OR_NONE]` | `PENDING_OWNER_INPUT` |
| 5 | `Balatro Clone` | `Flagship` · `Team · 5` | `projects/balatro-clone.html` | `[FILL_VERIFIED_GITHUB_URL]` | `[FILL_VERIFIED_LIVE_DEMO_URL_OR_NONE]` | `PENDING_OWNER_INPUT` |
| 6 | `Balatro Web` | `Personal Backend` · `Individual` | `projects/balatro-web.html` | `[FILL_VERIFIED_GITHUB_URL]` | `[FILL_VERIFIED_LIVE_DEMO_URL_OR_NONE]` *(CV notes Render deploy)* | `PENDING_OWNER_INPUT` |
| 7 | `API-CRUD` | `Personal Backend` · `Individual` | `projects/api-crud.html` | `[FILL_VERIFIED_GITHUB_URL]` | `[FILL_VERIFIED_LIVE_DEMO_URL_OR_NONE]` *(CV notes Render deploy)* | `PENDING_OWNER_INPUT` |
| 8 | `Real-Time Chat` | `Personal Backend` · `Individual` | `projects/realtime-chat.html` | `[FILL_VERIFIED_GITHUB_URL]` | `[FILL_VERIFIED_LIVE_DEMO_URL_OR_NONE]` *(CV notes Render deploy)* | `PENDING_OWNER_INPUT` |
| 9 | `Sokoban` | `Personal Backend` · `Individual` | `projects/sokoban.html` | `[FILL_VERIFIED_GITHUB_URL]` | `[FILL_VERIFIED_LIVE_DEMO_URL_OR_NONE]` | `PENDING_OWNER_INPUT` |

**Unblocked vs. Blocked Implementation Work**:
- Work that does **not** depend on external project URLs (`src/css/base.css`, `src/css/projects.css`, `src/css/case-study.css`, `src/projects/_template.html`) can be built immediately once `/speckit-tasks` is generated.
- Populating and closing `src/index.html#projects` and running the final `SC-002` link-integrity check remain strictly gated on completing all 7 `PENDING_OWNER_INPUT` rows above.

---

## Architecture & Concrete Changes by Affected File

### 1. Home Page Markup & Footer Sync — `src/index.html`

#### 1.1 Stylesheet Wiring (`<head>`)
- Immediately after `<link rel="stylesheet" href="css/profile.css" />` and before `<link rel="stylesheet" href="css/education.css" />`, insert:
  ```html
  <link rel="stylesheet" href="css/projects.css" />
  ```
- **Zero new `<script>` tags**: Do not add `js/projects.js`. Existing `js/scroll-reveal.js` handles `.reveal-up` blocks inside `#projects` natively.

#### 1.2 Exact Section Order Inside `<main id="main-content">` (`FR-001`)
1. `<section class="hero" id="hero" ...>` *(unchanged)*
2. `<section class="about" id="about" ...>` *(**strictly unchanged** — pillar links deferred to `SPEC-05` / `FR-018`)*
3. `<section class="profile" id="profile" ...>` *(**strictly unchanged** — adding `Testcontainers` or linking domains deferred to `SPEC-09` / `US-R3-07`)*
4. `<section class="projects" id="projects" aria-labelledby="projects-heading">` *(**new**)*
5. `<section class="education" id="education" ...>` *(unchanged)*
6. `<section class="contact" id="contact" ...>` *(unchanged)*

#### 1.3 Section `#projects` Semantic Hierarchy (`US-R2-01`, `FR-002`–`FR-006`)
- Mirror the shared Home section framing from `#profile`, `#education`, and `#contact`:
  - `<div class="projects__grain" aria-hidden="true"></div>`
  - `<div class="projects__inner page">`
  - `<header class="projects__header reveal-up" data-delay="0">`:
    - `<p class="projects__kicker">Selected Engineering Work</p>`
    - `<h2 class="projects__heading" id="projects-heading">Projects</h2>`
    - `<div class="projects__rule" aria-hidden="true"></div>`
- **Two Unfiltered Tier Groups** (zero filter/search/sort controls per `FR-002`):
  1. **Tier 1 — Flagship Case Studies**:
     - `<div class="projects__tier projects__tier--flagship" role="group" aria-labelledby="projects-tier-flagship">`
     - Header bar: `<h3 class="projects__tier-heading" id="projects-tier-flagship">Flagship Case Studies</h3>` + mono caption `<p class="projects__tier-caption">Architecture, ownership &amp; technical depth</p>`.
     - Grid: `<div class="projects__grid projects__grid--flagship">` containing 5 `<article>` cards in exact fixed order: `EasyEat` (with `.project-card--featured` spanning full width above the 2×2 grid on `> 900px`), followed by `RoomRTC`, `Engineering Portfolio`, `PSA & PMTool`, and `Balatro Clone`.
  2. **Tier 2 — Personal Backend Projects**:
     - `<div class="projects__tier projects__tier--personal" role="group" aria-labelledby="projects-tier-personal">`
     - Header bar: `<h3 class="projects__tier-heading" id="projects-tier-personal">Personal Backend Projects</h3>` + mono caption `<p class="projects__tier-caption">Focused solo backend systems &amp; test suites</p>`.
     - Grid: `<div class="projects__grid projects__grid--personal">` containing 4 `<article>` cards in exact fixed order: `Balatro Web`, `API-CRUD`, `Real-Time Chat`, `Sokoban`.

#### 1.4 Six-Element Project Summary Card DOM Contract (`FR-004`, `FR-005`, `FR-006`)
Every `<article>` card contains **strictly 6 compact elements** with zero nested interactive controls:

- **Unpublished Card Markup (9/9 cards at close of `SPEC-03`; 8/9 after `SPEC-03B`; 6/9 after `SPEC-04`)**:
  *(Position #1 `EasyEat` additionally carries `.project-card--featured` on `<article>` to span full width above the 2×2 flagship grid on desktop/tablet.)*
  ```html
  <article class="project-card project-card--flagship project-card--unpublished reveal-up" data-delay="1">
    <div class="project-card__body">
      <!-- [2] Tier + Collaboration Context (non-color-only badges) -->
      <div class="project-card__badges">
        <span class="project-card__badge project-card__badge--flagship">Flagship</span>
        <span class="project-card__badge project-card__badge--team">Team &middot; 4</span>
      </div>
      <!-- [1] Project Title -->
      <h4 class="project-card__title">RoomRTC</h4>
      <!-- [3] Factual 1–2 Sentence Engineering Summary -->
      <p class="project-card__summary">...</p>
    </div>

    <!-- [4] 3–5 High-Signal Verified Primary Stack Tags -->
    <ul class="project-card__tags" role="list" aria-label="RoomRTC stack">
      <li class="project-card__tag project-card__tag--flagship">Rust</li>
      ...
    </ul>

    <!-- Footer Bar: [5] Direct External Links + [6] Publication Status / CTA -->
    <div class="project-card__footer">
      <div class="project-card__external">
        <a class="project-card__ext-link" href="[VERIFIED_GITHUB_URL]" target="_blank"
          rel="noopener noreferrer" aria-label="RoomRTC GitHub repository">
          <span>GitHub</span>
          <span class="project-card__ext-arrow" aria-hidden="true">&#8599;</span>
        </a>
        <!-- Omit Live Demo <a> completely whenever the project has no verified deployment -->
      </div>
      <span class="project-card__status">
        <span class="project-card__status-mark" aria-hidden="true">&#9675;</span>
        <span>Case study coming soon</span>
      </span>
    </div>
  </article>
  ```

- **Published Card Markup Contract (Reused in `SPEC-03B`, `SPEC-04`, `SPEC-06`, `SPEC-07` — CSS fully implemented and verified in `SPEC-03`)**:
  - Replace modifier `project-card--unpublished` with `project-card--published`.
  - Replace `<span class="project-card__status">...</span>` with:
    ```html
    <a class="project-card__cta" href="projects/<slug>.html"
      aria-label="Read RoomRTC case study">
      <span>Read case study</span>
      <span aria-hidden="true">&rarr;</span>
    </a>
    ```
  - **Zero nested `<a>` tags**: `.project-card__cta::after` stretches over the `<article>` surface at `z-index: 1`, while `.project-card__external` sits at `position: relative; z-index: 2;`. Activating `GitHub` or `Live Demo` by mouse, touch, or keyboard activates ONLY that external link; activating the card surface or `Read case study` navigates ONLY to `projects/<slug>.html`.

#### 1.5 Verified 9-Project Card Copy & Tag Catalog (`FR-002`, `FR-004`, `FR-019`)
All summaries strictly respect `EVIDENCE_FIRST`, `OWNERSHIP_FIRST`, `NO_HYPE`, `NO_FAKE_METRICS`, `CI`-only labeling, and zero retroactive `F03` claims:

| Order | Title | Tier & Context Badges | 1–2 Sentence Factual Summary | Stack Tags (4–5) |
|---:|---|---|---|---|
| 1 | `EasyEat` *(featured full-width)* | `Featured Flagship` + `Team · 6` | `Multi-tenant restaurant ordering and operations platform built in Java 21, Spring Boot, and PostgreSQL by a 6-person FIUBA team across 9 Scrum sprints. Led the team and Spec-Driven Development workflow—authoring all 28 Spec Kit specs and implementing assigned backend and Docker/Render modules—backed by GitHub Actions CI with an 80% JaCoCo coverage gate.` | `Java / Spring Boot`, `PostgreSQL`, `SDD / Spec Kit`, `Docker`, `Testcontainers` |
| 2 | `RoomRTC` | `Flagship` + `Team · 4` | `Peer-to-peer WebRTC media system built in Rust by a 4-person FIUBA team. Implemented the SDP library from scratch, contributed to STUN/ICE/RTP, and resolved an RTP concurrency deadlock by splitting sender and receiver locks.` | `Rust`, `SDP`, `STUN / ICE`, `RTP`, `Concurrency` |
| 3 | `Engineering Portfolio` | `Flagship` + `Individual` | `Static engineering portfolio built with zero frameworks under Spec-Driven Development (SDD) and human-in-the-loop governance. Traces Lean Inception, USM, backlog, and constitutional specs directly to live HTML5, Vanilla CSS, and Vanilla JS.` | `HTML5`, `Vanilla CSS`, `Vanilla JS`, `SDD / Spec Kit`, `GitHub Pages` |
| 4 | `PSA & PMTool` | `Flagship` + `Team` | `Team software engineering project spanning 6 documented stakeholder sessions, SRS with bidirectional traceability, Domain Storytelling, and C4 architecture. Participated in requirements elicitation, designed the architecture, and implemented the Spring Boot and PostgreSQL REST backend.` | `Java`, `Spring Boot`, `PostgreSQL`, `C4 Model`, `REST API` |
| 5 | `Balatro Clone` | `Flagship` + `Team · 5` | `Object-oriented Java card-game implementation delivered across 4 iterations in 5 weeks by a 5-developer team. Built around the JokerStrategy hierarchy (Open/Closed Principle), Factory and Observer patterns, poker-hand evaluation, JUnit 5 TDD/BDD tests, and GitHub Actions CI.` | `Java`, `OOP / SOLID`, `GoF Patterns`, `JUnit 5`, `GitHub Actions (CI)` |
| 6 | `Balatro Web` | `Personal Backend` + `Individual` | `Stateless web migration with backend authority built in Spring Boot, Spring Security, JWT, CORS, and Docker. Verified with 89% JaCoCo backend coverage and OWASP Dependency-Check vulnerability scanning.` | `Spring Boot`, `JWT`, `Spring Security`, `Docker`, `JaCoCo` |
| 7 | `API-CRUD` | `Personal Backend` + `Individual` | `7-endpoint REST API with global JWT authentication middleware, MongoDB/Mongoose persistence, and Swagger documentation. Automated Jest and Supertest suites achieve 98.64% statement and 93.75% branch coverage.` | `Node.js`, `Express`, `MongoDB`, `JWT`, `Jest / Supertest` |
| 8 | `Real-Time Chat` | `Personal Backend` + `Individual` | `Multi-room real-time messaging backend built with Node.js, Socket.IO, WebSockets, Bearer JWT authentication, and MongoDB persistence. Includes Swagger endpoint documentation and unit plus integration tests reaching 95% branch coverage.` | `Node.js`, `Socket.IO`, `WebSockets`, `MongoDB`, `JWT` |
| 9 | `Sokoban` | `Personal Backend` + `Individual` | `Python and Flask REST backend implementing backtracking/DFS state search, cycle detection, and an undo/redo command stack. Containerized with Docker and verified with 90% backend pytest coverage.` | `Python`, `Flask`, `Docker`, `pytest` |

#### 1.6 `Footer` (`Portfolio Status`) Synchronization (`FR-017`)
Inside `#footer` in `src/index.html`:
- **`Currently Available` (6 navigable `<a class="footer__status-link">` items in exact USM order)**:
  1. `Hero` (`#hero`)
  2. `About / Engineering Identity` (`#about`)
  3. `Engineering Profile` (`#profile`)
  4. **`Projects` (`#projects`)** *(moved from `In Development` as navigable link)*
  5. `Education` (`#education`)
  6. `Contact` (`#contact`)
- **`In Development` (2 non-interactive `<span>` items)**:
  1. `Engineering Practices`
  2. `Algorithms & Data Structures`

---

### 2. Shared Grain Selector Update — `src/css/base.css`

- Add `.projects__grain` to the existing shared noise overlay selector list (lines 74–78):
  ```css
  .hero__grain,
  .about__grain,
  .profile__grain,
  .projects__grain,
  .education__grain,
  .contact__grain { ... }
  ```
- Zero other edits to `src/css/base.css`.

---

### 3. Home Projects Stylesheet — `src/css/projects.css`

All visual primitives consumed strictly via `var(--...)` from `src/css/tokens.css` (zero hardcoded hex colors, zero hardcoded font families, zero hardcoded border radii, zero drop shadows):

- **Section Framing**: `.projects` mirrors `.profile` / `.education` / `.contact` (`position: relative; padding-block: clamp(var(--space-16), 9vw, var(--space-24)); background-color: var(--color-bg-base); overflow: hidden;`) with full-width `.projects::before` faded hairline rule, `.projects__inner` flex column (`gap: var(--space-12)`), and `.projects__header` (`kicker` in `--color-accent`, `h2` in `Geist` `clamp(var(--text-2xl), 4vw, var(--text-3xl))`, gold `.projects__rule`).
- **Tier Layout (Dual Grid Tonal)**:
  - `.projects__tier`: flex column (`gap: var(--space-4); min-width: 0;`).
  - `.projects__tier-header`: flex row (`justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: var(--space-2);`).
  - `.projects__tier--flagship .projects__tier-heading`: `--color-accent` (`8.79:1`); `.projects__tier--personal .projects__tier-heading`: `--color-text-secondary` (`5.76:1`).
  - `.projects__grid`: `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-4);`.
- **Card Surfaces & Non-Color-Only Hierarchy**:
  - `.project-card`: `position: relative; display: flex; flex-direction: column; gap: var(--space-4); border-radius: var(--radius-md); min-width: 0;`.
  - `.project-card--flagship`: `background-color: var(--color-bg-raised); border: var(--rule-width) solid var(--rule-color); border-left: var(--rule-width) solid var(--color-accent); padding: var(--space-6);` (`1px` warm-gold left border via `--rule-width`, adhering strictly to `shadcn/SKILL.md` §3.4 & §4.2 with zero raw pixel literals).
  - `.project-card--featured`: `grid-column: 1 / -1;` on desktop/tablet (`> 900px`) for #1 lead flagship **EasyEat** above the 2×2 grid of the other 4 Flagships, with `.project-card--featured .project-card__summary` constrained to `max-width: 72ch` for comfortable reading measure; resets `grid-column: auto;` at `<= 900px`.
  - `.project-card--personal`: `background-color: var(--color-bg-base); border: var(--rule-width) solid var(--rule-color); padding: var(--space-5);`.
- **Non-Color-Only Tier & Collaboration Badges (`FR-003`)**:
  - `.project-card__badges`: flex row (`flex-wrap: wrap; gap: var(--space-2);`).
  - `.project-card__badge`: `DM Mono`, `--text-xs`, uppercase, `--tracking-wide`, `padding: var(--space-1) var(--space-2)`, `border-radius: var(--radius-sm)`.
  - `.project-card__badge--flagship`: `--color-accent` text on `--color-accent-dim`, `border: var(--rule-width) solid var(--color-accent)` (`6.14:1` on raised) — reused cleanly for both `Featured Flagship` (EasyEat) and `Flagship` badges without introducing an extra badge modifier class.
  - `.project-card__badge--personal`: `--color-text-secondary` text on `transparent`, `border: var(--rule-width) solid var(--color-text-secondary)` (`5.76:1` on base).
  - `.project-card__badge--team`: `--color-text-primary` text on `--color-bg-muted`, `border: var(--rule-width) solid var(--color-bg-muted)` (`12.19:1`, solid container).
  - `.project-card__badge--individual`: `--color-text-secondary` text on `transparent`, `border: var(--rule-width) dashed var(--color-text-secondary)` (`>= 5.52:1`, dashed container — mirrors `#profile`'s non-color-only border language).
- **Card Copy & Stack Tags**:
  - `.project-card__title`: `Geist`, `clamp(var(--text-md), 1.6vw, var(--text-lg))`, `--weight-semibold`, `--color-text-primary`.
  - `.project-card__summary`: `Geist`, `--text-base`, `--leading-loose`, `--color-text-secondary` (`>= 5.52:1`), `overflow-wrap: break-word`.
  - `.project-card__tags`: `display: flex; flex-wrap: wrap; gap: var(--space-2);`.
  - `.project-card__tag--flagship`: `--color-bg-muted` + `--color-text-primary` (`12.19:1`); `.project-card__tag--personal`: `--color-bg-raised` + `--color-text-primary` + `var(--rule-width) solid var(--rule-color)` (`16.13:1`).
- **Footer Actions, Stretched-Link & Unpublished Guard (`FR-005`, `FR-006`)**:
  - `.project-card__footer`: `display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-3); padding-top: var(--space-4); margin-top: auto; border-top: var(--rule-width) solid var(--color-bg-muted);`.
  - `.project-card__external`: `position: relative; z-index: 2; display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2);`.
  - `.project-card__ext-link`: `display: inline-flex; align-items: center; gap: var(--space-1); min-height: 2rem; padding: var(--space-1) var(--space-3); border-radius: var(--radius-sm); border: var(--rule-width) solid var(--color-text-secondary); color: var(--color-text-primary); font-family: var(--font-mono); font-size: var(--text-xs); font-weight: var(--weight-medium); letter-spacing: var(--tracking-wide); text-transform: uppercase;`
    - `:hover` / `:focus-visible`: `border-color: var(--color-accent); color: var(--color-accent);`.
    - `:active`: `border-color: var(--color-accent-hover); color: var(--color-accent-hover);`.
  - **Published card stretched-link (`.project-card--published`)**:
    - `transition: border-color var(--duration-fast) var(--ease-out-quad);`
    - `:hover`: `border-color: var(--color-accent);`
    - `.project-card__cta`: `display: inline-flex; align-items: center; gap: var(--space-1); min-height: 2rem; font-family: var(--font-mono); font-size: var(--text-xs); font-weight: var(--weight-medium); letter-spacing: var(--tracking-wide); text-transform: uppercase; color: var(--color-accent);`
    - `.project-card__cta::after`: `content: ""; position: absolute; inset: 0; z-index: 1; border-radius: var(--radius-md);`
    - `.project-card__cta:hover`, `.project-card__cta:focus-visible`: `color: var(--color-accent-hover);`
    - `.project-card__cta:active`: `color: var(--color-text-primary);`
    - `.project-card--published:has(.project-card__cta:focus-visible)`: `border-color: var(--color-accent);` (progressive enhancement; `:focus-visible` ring on `.project-card__cta` remains visible in all browsers).
  - **Unpublished card (`.project-card--unpublished`)**:
    - Zero hover border change, zero `cursor: pointer`, zero `::after` overlay.
    - `.project-card__status`: `display: inline-flex; align-items: center; gap: var(--space-2); font-family: var(--font-mono); font-size: var(--text-xs); color: var(--color-text-secondary);` (`>= 5.52:1`).
- **Responsive Breakpoints & Motion (`FR-020`)**:
  - `>= 1440px`: `.projects__heading` scales up cleanly (`clamp(var(--text-3xl), 4vw, var(--text-4xl))`), matching `.profile__heading`.
  - `<= 900px`: `.projects__grid` collapses to `1fr`.
  - `<= 680px`: `.projects` `padding-block: var(--space-16)`, card padding tightens to `var(--space-5)`.
  - `@media (max-width: 680px), (hover: none), (pointer: coarse)`: `.project-card__ext-link` and `.project-card__cta` expand to `min-height: 2.75rem` (`44px`) touch targets.
  - `@media (prefers-reduced-motion: reduce)`: disables all transitions on `.project-card`, `.project-card__ext-link`, and `.project-card__cta`.

---

### 4. Reusable Case-Study Reference Template — `src/projects/_template.html`

Delivered as a standalone, directly inspectable static HTML5 blueprint served at `/projects/_template.html` (`src/.nojekyll` enabled), strictly isolated and zero-JS:

#### 4.1 `<head>` Metadata & Isolation (`FR-008`, `FR-016`)
- `<meta charset="UTF-8" />`, `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`
- `<meta name="description" content="Internal structural case-study blueprint (SPEC-03 reference template) for Valentino Carmona's engineering portfolio." />` *(with an HTML comment instructing authors of `SPEC-03B`/`04`/`06`/`07` to replace with project-specific `description` and Open Graph tags per `US-R4-02`)*
- `<meta name="author" content="Valentino Carmona" />` and `<meta name="theme-color" content="#0b0b0d" />` (mirroring `src/index.html`)
- **Mandatory crawler exclusion**: `<meta name="robots" content="noindex, nofollow" />` (with an explicit HTML comment reminding authors of `SPEC-03B`/`04`/`06`/`07` to **remove** `noindex, nofollow` and add real page-specific Open Graph tags when creating published `<slug>.html` pages).
- `<title>Case Study Blueprint (Internal Template) · Valentino Carmona</title>`
- Relative icons (`../img/favicon.svg`, `../img/favicon.png`, `../img/apple-touch-icon.png`) and Google Fonts (`Geist` + `DM Mono`, exact query string from `src/index.html`).
- Stylesheets loaded in order:
  1. `<link rel="stylesheet" href="../css/tokens.css" />`
  2. `<link rel="stylesheet" href="../css/base.css" />`
  3. `<link rel="stylesheet" href="../css/case-study.css" />`
- **Zero `<script>` dependencies** (100% static native HTML/CSS).

#### 4.2 Landmarks, Blueprint Banner, Return Control & Action Bar (`FR-009`, `FR-010`, `FR-016`)
1. `<a class="skip-link" href="#main-content">Skip to main content</a>`
2. **Internal Blueprint Banner (`<div class="cs-blueprint-banner" role="note" aria-label="Internal structural blueprint notice">`)**:
   - Styled with `--color-status-warning` on `--color-status-warning-dim` (`6.72:1` contrast) and `var(--rule-width)` `--color-status-warning` border: clearly states `Internal Structural Blueprint — SPEC-03 Reference Template. Populated with neutral structural placeholders only; not a published case study. Remove this banner and the noindex meta tag when authoring projects/<slug>.html.`
3. **Top Navigation Strip (`<header class="cs-topbar">`)**:
   - Inside `.page`: prominent return link `<a class="cs-back-link" href="../index.html#projects"><span aria-hidden="true">&larr;</span><span>Back to Projects</span></a>` + concise context identity (`Valentino Carmona · Case Study Blueprint`).
4. **Main Landmark (`<main id="main-content" class="cs-main">`)**:
   - **Hero / Header Block (`<header class="cs-hero page" aria-labelledby="cs-title">`)**:
     - Tier & collaboration context badges (`[Tier: Flagship Case Study | Personal Backend Project]` + `[Collaboration: Team (N) | Individual]`).
     - Single `<h1>` (`id="cs-title"`): `[Project Title — Canonical Name]`.
     - Concise executive abstract (`[1–2 sentence factual engineering abstract summarizing problem scope and verified outcome]`).
     - Verified primary stack list (`<ul class="cs-stack" role="list" aria-label="Verified technology stack">`).
     - **Redundant Top Action Bar (`<div class="cs-actions" role="group" aria-label="Project external links">`)** (`FR-010`):
       - **Published pages (`SPEC-03B`/`04`/`06`/`07`)**: Render `<a class="cs-action cs-action--primary" href="[VERIFIED_GITHUB_URL]" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>` (mandatory); render `<a class="cs-action cs-action--secondary" href="[VERIFIED_LIVE_DEMO_URL]" ...>Live Demo ↗</a>` strictly when deployed (omit element completely otherwise); render `<a class="cs-action cs-action--secondary" href="[VERIFIED_VIDEO_URL]" ...>Video Walkthrough ↗</a>` strictly when a verified video exists (omit element completely otherwise).
       - **Reference template (`_template.html` in `SPEC-03`)**: Render all three action button variants as valid, keyboard-focusable internal blueprint links pointing to `#template-action-notes` (an authoring note inside `Overview & Context` documenting the mandatory/conditional rules). These internal template anchors MUST omit `target="_blank"` (so clicking them jumps in-place instead of opening duplicate tabs) and carry descriptive template-note `aria-label` attributes, accompanied by an HTML authoring comment showing the exact `target="_blank" rel="noopener noreferrer"` markup required on published `<slug>.html` pages. This allows QA to inspect default, hover, `:focus-visible`, active, and `44px` touch states on all three action controls while guaranteeing zero `404` responses and zero fabricated external URLs (`FR-016`, `SC-007`).

#### 4.3 Single-DOM Two-Column Reading Shell & In-Page Section Index (`FR-011`, `FR-012`)
Inside `<div class="cs-shell page">`, render **one** `<nav class="cs-toc" aria-label="Case study sections">` landmark inside `<aside class="cs-sidebar">` wrapping `<details class="cs-toc-disclosure" open>` (with `<summary class="cs-toc-disclosure__summary">On this page</summary>` and a single `<ol class="cs-toc__list">` of section anchors `#overview`, `#problem`, `#architecture`, `#ownership`, `#deep-dive`, `#ai-sdd`, `#testing-debugging`, `#lessons`):
- **Single-DOM advantage**: Eliminates duplicate `<nav>` landmarks for screen readers and ensures that removing an optional section (`#ai-sdd` or `#testing-debugging`) requires deleting only one `<li>` entry in one list.
- **Desktop (`>= 1024px`)**: `.cs-sidebar` occupies the sticky left column (`14rem`, `position: sticky; top: var(--space-8)`), with `<summary class="cs-toc-disclosure__summary">` remaining interactive (zero `pointer-events: none`) so users can toggle it cleanly and the TOC can never get permanently trapped closed if collapsed on mobile and resized to desktop. Ancestors of `.cs-sidebar` (`body`, `.cs-main`, `.cs-shell`) MUST NOT set `overflow: hidden` (which would break `position: sticky`).
- **Tablet/Mobile (`< 1024px`)**: `.cs-sidebar` stacks cleanly above Block 1 as a native collapsible `<details class="cs-toc-disclosure" open>` panel operated by pointer or keyboard (`Enter`/`Space`) with zero JavaScript.

#### 4.4 The 8 Canonical Semantic Blocks (`F01`–`F06`, `FR-012`–`FR-015`)
Inside `<article class="cs-content">`, ordered sequentially with clean `<h2>` -> `<h3>` heading hierarchy:

1. **`<section class="cs-section" id="overview" aria-labelledby="overview-heading">`** — **01 · Overview & Context**:
   - Complementary operational context without repeating `.cs-hero`'s badges, abstract, or stack list: structured `<dl class="cs-meta-grid">` (`Scope Depth: Flagship | Personal Backend`, `Timeline & Context: [Course / Personal · YYYY]`, `Team / Ownership Context`, `Key Deliverables / Artifacts`) + concise situational framing slot (`[1 short paragraph framing evaluation scope or domain context]`).
   - Blueprint-only `#template-action-notes` callout documenting conditional action link rules (`GitHub` mandatory; omit `Live Demo` / `Video Walkthrough` completely if absent; delete this callout when authoring published case studies).
2. **`<section class="cs-section" id="problem" aria-labelledby="problem-heading">`** — **02 · Problem**:
   - Problem statement prose (`max-width: 68ch`), real constraints list, and concrete goals list.
3. **`<section class="cs-section" id="architecture" aria-labelledby="architecture-heading">`** — **03 · Architecture**:
   - Architectural overview prose (`max-width: 68ch`) + `<figure class="cs-diagram">` slot (`--color-bg-raised`, `var(--rule-width) solid var(--rule-color)`, `--radius-md`) containing an embedded semantic SVG / structured ASCII-flow placeholder container (`.cs-diagram__frame` with `overflow-x: auto` / responsive `max-width: 100%`) and `<figcaption class="cs-diagram__caption">` in `DM Mono`.
4. **`<section class="cs-section" id="ownership" aria-labelledby="ownership-heading">`** — **04 · Ownership Matrix (`F04`)**:
   - Explicitly demonstrates **both structural variants** (`FR-013`, `FR-016`):
     - **Variant A — Team Project Attribution Matrix** (badged `Template Variant A · Team Projects — Delete Variant B for team cases`):
       - Wrapped in `.table-scroll` (`overflow-x: auto; max-width: 100%; border: var(--rule-width) solid var(--rule-color); border-radius: var(--radius-md)`).
       - Accessible `<table class="cs-ownership-table">` with `<caption>`, `<thead>` (`--color-bg-muted` background + `--color-text-primary` `12.19:1` text), columns `Scope / Subsystem`, `Attribution Verb`, `Individual Responsibility`, and `Team Deliverables / Explicit Exclusions`.
       - Demonstrates all 7 evidence-backed auditable action verb badges (`Led`, `Authored`, `Implemented`, `Contributed to`, `Proposed`, `Diagnosed`, `Collaborated on`) + an explicit **Excluded — Team-owned** row badged in `--color-status-danger` on `--color-status-danger-dim` (`5.22:1`) so non-individual subsystems are never ambiguously claimed.
     - **Variant B — 100% Individual Solo-Ownership Block** (badged `Template Variant B · Individual Projects — Delete Variant A for solo cases`):
       - Compact elevated panel (`.cs-solo-ownership`) stating `100% Individual Authorship` alongside structured end-to-end scope fields (`Design & Architecture`, `Implementation`, `Testing & Verification`, `Deployment / Docs`).
5. **`<section class="cs-section" id="deep-dive" aria-labelledby="deep-dive-heading">`** — **05 · Technical Deep Dive & Decisions**:
   - Structured **Technical Decision Record** card (`.cs-decision`, `--color-bg-raised`, `--radius-md`, `var(--rule-width) solid var(--rule-color)`) containing a 4-part `<dl class="cs-decision__grid">` with explicit labeled terms: `Why`, `Decision`, `Trade-off`, and `Result`.
   - **Code Excerpt Artifact Slot** (`.cs-code-panel`): optional top header bar (`.cs-code-panel__meta` showing `[filename.ext]` and `[Language]` in `DM Mono`) + `<pre class="cs-code-panel__pre"><code>...</code></pre>` with `overflow-x: auto`, `tab-size: 2`, and a deliberately long neutral placeholder line in `_template.html` so mobile QA proves local horizontal scrolling with zero page-level overflow (`FR-015`).
6. **`<section class="cs-section cs-section--optional" id="ai-sdd" aria-labelledby="ai-sdd-heading">`** — **06 · AI/SDD Process (`F03` — Strictly Optional)**:
   - Badged `Optional Block · Truthfulness Gate (F03)` with explicit HTML comment: *Include ONLY on projects where AI-assisted Spec-Driven Development with human-in-the-loop was genuinely applied (e.g., EasyEat, Engineering Portfolio). For all other projects, delete this entire `<section id="ai-sdd">` AND its matching `<li><a href="#ai-sdd">...</a></li>` entry in the in-page index — zero empty stubs or "N/A" notes.*
   - Contains structured slots for `Specification Flow`, `Human-in-the-Loop Corrections`, `Verification Evidence`, plus an explicit optional 4th sub-block **`Team Coordination & Spec Handoff`** (badged `Optional Sub-block · Team SDD Only` — kept for team-scale SDD projects such as `EasyEat` and deleted cleanly on solo SDD projects such as `Engineering Portfolio`).
7. **`<section class="cs-section cs-section--adaptive" id="testing-debugging" aria-labelledby="testing-debugging-heading">`** — **07 · Testing & Debugging (`F05` — Evidence-Adaptive)**:
   - Badged `Evidence-Adaptive Block (F05)` with explicit HTML comment: *Keep ONLY sub-blocks backed by verifiable evidence; delete unused sub-blocks cleanly; if no verifiable `F05` evidence applies to the project, delete the entire `<section id="testing-debugging">` AND its matching `<li><a href="#testing-debugging">...</a></li>` in the index.*
   - Three independent modular sub-blocks (`<h3>`):
     - **Sub-block 7A — Automated Testing & `CI`**: Verified metrics list (using `--color-status-success` / `--color-status-success-dim` badge slot, strictly labeled `CI` — never `CI/CD` without continuous deployment).
     - **Sub-block 7B — Functional & Accessibility Verification**: Concrete QA checks / reproducible verification steps.
     - **Sub-block 7C — Step-by-Step Root-Cause Debugging**: Ordered diagnostic sequence (`<ol class="cs-debug-steps">`: `Symptom` -> `Root Cause` -> `Fix` -> `Verification`).
8. **`<section class="cs-section" id="lessons" aria-labelledby="lessons-heading">`** — **08 · Lessons Learned & Limitations (`F06`)**:
   - Structured two-part layout (`.cs-lessons-grid`): `Current Limitations & Known Trade-offs` (subtle `--color-status-warning` cue paired with text) and `Concrete Lessons & Grounded Next Steps`.

#### 4.5 Compact Closing Footer (`FR-009`)
- `<footer class="cs-footer" aria-label="Case study footer">` inside `.page`:
  - **Primary Closing Navigation (`.cs-footer__nav`)**: `<a class="cs-footer__nav-link" href="../index.html#projects">← Back to Projects</a>` + `<a class="cs-footer__nav-link" href="../index.html#contact">Jump to Contact →</a>`.
  - **Concise Identity & Professional Links (`.cs-footer__meta`, `.cs-footer__identity`, `<ul class="cs-footer__links" role="list">`, `<a class="cs-footer__link">`)**: `Valentino Carmona · Backend Software Engineering · AI-Assisted SDD` + direct links to `GitHub`, `LinkedIn`, and `Email` (self-contained in `src/css/case-study.css` because case-study pages do not load `src/css/footer.css`).
  - **Explicit Exclusion**: Completely omits Home's `Portfolio Status` map.

---

### 5. Reusable Case-Study Stylesheet — `src/css/case-study.css`

Consumes `src/css/tokens.css` exclusively via `var(--...)`:
- **Reading measure & overflow containment (`FR-015`)**:
  - `.cs-prose` (paragraphs, lists): `max-width: 68ch; line-height: var(--leading-loose); color: var(--color-text-secondary);`.
  - `.cs-section`: `scroll-margin-top: var(--space-8);` (ensures clean top breathing room on in-page TOC anchor jumps).
  - `.cs-content`, `.cs-section`, `.cs-decision`, `.cs-code-panel`, `.cs-diagram`: `min-width: 0; max-width: 100%;`.
  - `.cs-code-panel__pre`: `overflow-x: auto; max-width: 100%; padding: var(--space-4); font-family: var(--font-mono); font-size: var(--text-sm); line-height: var(--leading-normal); tab-size: 2; color: var(--color-text-primary);`.
  - `.table-scroll`: `overflow-x: auto; max-width: 100%; border: var(--rule-width) solid var(--rule-color); border-radius: var(--radius-md); background-color: var(--color-bg-raised);`.
  - `.cs-ownership-table`: `width: 100%; min-width: 36rem; border-collapse: collapse;` (forcing graceful local scroll inside `.table-scroll` on narrow mobile screens instead of squishing columns into unreadable single-character stacks, with **zero** page-level overflow).
  - `.cs-ownership-table thead th`: `background-color: var(--color-bg-muted); color: var(--color-text-primary);` (**`12.19:1`** AAA — explicitly avoiding `--color-text-secondary` on `--color-bg-muted`).
- **Action Bar & Button States (`FR-010`, `FR-020`)**:
  - `.cs-action--primary`: `--color-accent` border + text, inverted solid `--color-accent` fill with `--color-bg-base` text (`8.79:1`) on `:hover`/`:focus-visible`.
  - `.cs-action--secondary`: `--color-text-secondary` border (`>= 5.52:1`) + `--color-text-primary` text, `--color-accent` border + text on `:hover`/`:focus-visible`.
  - Touch targets: `min-height: 2.75rem` (`44px`) on `.cs-back-link`, `.cs-action`, `.cs-toc-disclosure__summary`, `.cs-footer__nav-link`, and on mobile/touch (`<= 680px`, `hover: none`, `pointer: coarse`) also on `.cs-toc__link` and `.cs-footer__link`.
- **Responsive Breakpoints, Sticky Guard & Print Rules**:
  - **Sticky ancestor guard**: Do NOT apply `overflow: hidden` to `body`, `.cs-main`, or `.cs-shell` (preserves `position: sticky` on `.cs-sidebar`).
  - `>= 1024px`: `.cs-shell` renders `grid-template-columns: 14rem minmax(0, 1fr); gap: var(--space-10); align-items: start;`, `.cs-sidebar` is `position: sticky; top: var(--space-8);`, `.cs-toc-disclosure__summary` stays keyboard/pointer-interactive (no `pointer-events: none`).
  - `< 1024px`: `.cs-shell` collapses to `1fr`; `.cs-sidebar` flows above `.cs-content` as an interactive `<details class="cs-toc-disclosure" open>` panel (`--color-bg-raised`, `var(--rule-width) solid var(--rule-color)`, `--radius-md`).
  - `<= 680px`: `.cs-hero`, `.cs-shell`, and `.cs-footer` tighten padding; `.cs-meta-grid`, `.cs-decision__grid`, and `.cs-lessons-grid` stack cleanly to `1fr`.
  - `@media print`: hide `.cs-blueprint-banner`, `.cs-topbar`, and `.cs-sidebar`; collapse `.cs-shell` to `1fr` so case-study prose and technical artifacts print cleanly in linear order.
  - `@media (prefers-reduced-motion: reduce)`: disables all transitions on links, buttons, and disclosure icons.

---

### 6. Documentation & Traceability Synchronization (`FR-018`, Constitution VI)

Before closing `SPEC-03`, synchronize both repository documents:

1. **`docs/producto/PORTFOLIO_TRACEABILITY.md`** *(neutral professional Spanish per Language Separation constraint)*:
   - Update header metadata:
     - `Scope actual`: `HERO (Section 01) · ABOUT (Section 02) · ENGINEERING PROFILE (Section 03) · PROJECTS (Section 04) · EDUCATION (Section 07) · CONTACT (Section 08) · FOOTER · CASE STUDY TEMPLATE`
     - `Ultima actualizacion`: `2026-12-14` *(or final implementation closure date)*
   - Reconcile stale pre-`v1.1.0` repository paths and records across the document:
     - `DEP-01`–`DEP-04`: prefix website source paths with `src/` (`src/index.html`, `src/css/*`, `src/js/contact.js`).
     - `MIS-01`, `HERO` (CV download row), and `FOOTER` (CV download row): update stale `docs/valentino_carmona_cv.pdf` to repository path `src/assets/valentino_carmona_cv.pdf` and relative HTML `href="assets/valentino_carmona_cv.pdf"`.
     - `HERO` (semantics row): update `<main id="main-content">` scope note to cover all active Home sections (`#hero` through `#contact`, including `#projects`).
     - `MIS-02`: update stale `Pages source: main / root` to GitHub Actions deployment from `src/` (`.github/workflows/deploy-pages.yml`).
     - `MIS-03`: update stale `Portfolio/img/` / `img/og-preview.png` repository path to `src/img/og-preview.png`.
     - `ENGINEERING PROFILE` (extended technical view row): clarify that `SPEC-03` introduces the sticky case-study TOC sidebar on `src/projects/<slug>.html`, while the extended technical knowledge-base Documentation UI remains deferred to Release 3 / `SPEC-08`.
   - Add two new tables under **Section 3 (`REGISTRO DE DECISIONES DE DISENO`)**:
     - **`PROJECTS (Section 04)`**: Dual Grid Tonal + Featured Lead Card layout (`Flagship`: `EasyEat` featured full-width lead card on top + 2×2 raised grid with gold accent bar vs. `Personal Backend` 2×2 base canvas), unfiltered 9-project fixed order (`FR-002`), 6 compact summary elements (`FR-004`), pure HTML/CSS accessible stretched-link pattern (zero `src/js/projects.js`), generalized unpublished anti-404 protection (`Case study coming soon`), canonical `Balatro Web` normalization, and `FR-007` URL verification gate.
     - **`PLANTILLA DE CASO DE ESTUDIO (src/projects/_template.html)`**: Shared `src/css/case-study.css` architecture, 2-column sticky TOC on desktop + single-DOM `<details>` on mobile, 8 canonical `F01`–`F06` blocks, dual Team (7 evidence-backed auditable verbs + explicit exclusions) / Individual `Ownership Matrix` variants, strictly optional `F03` (including optional `Team Coordination & Spec Handoff` sub-block for team-scale SDD), evidence-adaptive `F05`, local overflow containment for code/tables/diagrams, compact closing footer (`Projects` + `Contact`, without `Portfolio Status`), and `noindex, nofollow` unlinked blueprint isolation.
   - Update **`FOOTER`** table: record live navigable behavior of `Currently Available` (6 `<a class="footer__status-link">` links: `Hero`, `About / Engineering Identity`, `Engineering Profile`, `Projects`, `Education`, `Contact`) and 2 non-interactive `In Development` indicators (`Engineering Practices`, `Algorithms & Data Structures`).
2. **`README.md`**:
   - Update `Structure` tree under `src/` to include `src/css/projects.css`, `src/css/case-study.css`, and `src/projects/_template.html` (noting it as an internal unlinked blueprint).
   - Update `Sections (in progress)` checklist to mark `[x] Projects` (6 of 8 sections live).

---

## Verification Strategy Mapped to `SC-001`–`SC-007` & Edge Cases

Full executable commands and browser inspection steps are documented in [quickstart.md](quickstart.md):

| Success Criterion / Edge Case | Verification Method | Pass Condition |
|---|---|---|
| **`SC-001`** (<30s 9-project two-tier & collaboration scan) | Visual + DOM audit on `src/index.html#projects` (`1280px` & `375px`) | All 9 canonical names in exact `FR-002` order (`EasyEat` featured full-width lead card #1 + 4 Flagships 2×2 + 4 Personal 2×2); zero filter controls; unambiguous text + visual distinction between `Flagship` vs. `Personal Backend` and `Team` vs. `Individual`. |
| **`SC-002`** (100% verified `GitHub` + deployed `Live Demo`, zero double navigation) | `FR-007` registry check + deterministic HTTP reachability check (`quickstart.md` §2.5) + temporary published-card stretched-link test in browser | 9/9 `GitHub` links return `2xx`/`3xx` (`0` `404`s); 100% of owner-confirmed deployed projects expose a non-`404` `Live Demo` (`2xx`/`3xx` or sleeping/paused Render free-tier `503` permitted during local QA; any `404` blocks closure; 0 dead/placeholder stubs on non-deployed projects); activating external links inside a published card opens ONLY the external URL (`0` nested `<a>`, `0` double navigation). |
| **`SC-003`** (Zero broken links / zero 404 on unpublished case studies) | Automated DOM & link scan on `src/index.html#projects` | 9/9 cards at close of `SPEC-03` carry `.project-card--unpublished` + non-navigable `Case study coming soon` indicator; 0 links to nonexistent `projects/*.html`; 0 `404` responses. |
| **`SC-004`** (<60s template audit + blueprint isolation) | Browser inspection of `/projects/_template.html` + static HTML scan of `src/index.html` | Top return control, action bar, in-page index, all 8 canonical blocks, and compact closing footer located immediately; `<meta name="robots" content="noindex, nofollow">` + blueprint banner present; 0 links to `_template.html` from `src/index.html`; 0 fabricated claims/metrics. |
| **`SC-005`** (Template adaptability for `F03`, `F04`, `F05`, actions, depth) | Structural + authoring-comment audit of `src/projects/_template.html` & `src/css/case-study.css` | Clean independent removal verified for `F03`, `F05` sub-blocks/whole block, `Live Demo`/`Video Walkthrough`, and clean switching between Team & Solo `Ownership Matrix` variants and Flagship vs. Personal depth. |
| **`SC-006`** (`Footer` 6/2 sync + docs sync + `#about` untouched) | DOM check on `#footer` & `#about` + diff audit on `PORTFOLIO_TRACEABILITY.md` & `README.md` | 6 navigable `Currently Available` links (including `#projects`) + 2 non-interactive `In Development` indicators; `#about` unmodified; traceability & README 100% synchronized. |
| **`SC-007`** (WCAG 2.2 AA, responsive zero-overflow, editorial integrity) | Multi-viewport overflow script (`320px`–`1920px`), keyboard walkthrough, contrast check, no-JS & reduced-motion check, anti-hype scan | `scrollWidth <= clientWidth` across all viewports (including long code line, `Ownership Matrix` table, and diagram slot); 0 WCAG 2.2 AA failures; 0 console errors; 0 hype/ownership/truthfulness violations. |

---

## Complexity Tracking

*Empty — zero constitutional violations require justification.*
