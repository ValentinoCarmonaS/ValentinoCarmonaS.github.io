---
description: "Atomic, dependency-ordered implementation tasks for SPEC-03 (US-R2-01, US-R2-02)"
---

# Tasks: Projects Showcase Section and Reusable Case-Study Page Template

**Input**: Design documents from `specs/003-projects-case-studies/`  
**Prerequisites**: [plan.md](plan.md) (required), [spec.md](spec.md) (required), [research.md](research.md), [quickstart.md](quickstart.md)  
**Source User Stories**: `US-R2-01`, `US-R2-02` (Release R2 · Activity `A03` · Scope: `F01`, `F02`, `F03`, `F04`, `F05`, `F06`)

**Verification & TDD Strategy (Red -> Green, Zero Extra Dependencies)**: Per `.specify/memory/constitution.md` `v1.2.0` (Principle IV: zero runtime frameworks, zero build tools, zero external test runners) and confirmed product-owner direction during `/grill-me`, this static GitHub Pages repository preserves the exact `SPEC-01`/`SPEC-02` verification model — no `package.json` or `tests/` directory is introduced. Instead, every User Story phase (`US1`–`US3`) follows a strict **Verification-First (Red) -> Implementation -> Verification (Green)** cycle:
- Run the deterministic static assertions and browser/DevTools checks defined in [quickstart.md](quickstart.md) FIRST and confirm they FAIL (**Red**) before creating or modifying source files.
- Implement the story's atomic frontend/documentation changes.
- Re-run the exact same assertions and browser scenarios to confirm they PASS (**Green**).

**Organization**: Tasks are grouped by the three prioritized User Stories in [spec.md](spec.md) (`US1` P1 MVP, `US2` P1, `US3` P2) in exact spec priority order. Note on execution parallelism around `FR-007`: `US1`'s stylesheet (`T006`) and all of `US2` (`T010`–`T013`) require zero external project URLs and can execute immediately after Phase 2, while populating live cards in `src/index.html#projects` (`T008`) is strictly gated on completing the mandatory `FR-007` External URL Verification Gate (`T007`).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (disjoint files, no dependency on incomplete tasks in the same wave)
- **[Story]**: User story mapping (`[US1]`, `[US2]`, `[US3]`) — used strictly in User Story phases
- Every task specifies exact repository-relative file paths

## Path Conventions

Dependency-free static website isolated under `src/` per `.specify/memory/constitution.md` `v1.2.0`: `src/index.html`, `src/css/*.css`, `src/projects/_template.html`, `docs/producto/PORTFOLIO_TRACEABILITY.md`, and `README.md`.

---

## Phase 1: Setup (Baseline Verification)

**GitHub Issue**: [#32](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/32)

**Purpose**: Verify the post-`SPEC-02` / Constitution `v1.2.0` repository baseline and local static preview environment before modifying any code or documentation.

- [x] T001 Verify post-`SPEC-02` static baseline (`src/index.html` `<main id="main-content">` landmark wrapping `#hero`, `#about`, `#profile`, `#education`, `#contact`, `src/.nojekyll`, `src/css/tokens.css`, `src/css/base.css`, `src/js/scroll-reveal.js`) and confirm clean local HTTP preview via `python3 -m http.server 8000 --bind 127.0.0.1 --directory src` with `0` console errors and `0` HTTP `404`s
- [ ] T002 [P] Audit pre-`SPEC-03` documentation baseline in `docs/producto/PORTFOLIO_TRACEABILITY.md` (5/3 `Footer` status, stale pre-`v1.1.0` paths across `DEP-01..04`/`MIS-01..03`/`HERO`/`FOOTER`, `HERO` `<main>` scope, `ENGINEERING PROFILE` sidebar note, and absent `Projects`/case-study template decision tables) and `README.md` (`[ ] Projects`, 5 checked sections, absent `projects.css`/`case-study.css`/`projects/_template.html` entries)

---

## Phase 2: Foundational (Shared Architectural Guardrails & Base Grain)

**GitHub Issue**: [#33](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/33)

**Purpose**: Lock shared cross-story visual/accessibility guardrails and extend `src/css/base.css` with `.projects__grain` so all User Story phases consume centralized tokens with zero duplicated SVG noise data-URIs.

**CRITICAL**: No User Story implementation may begin until Phase 2 is complete.

- [ ] T003 Confirm shared Shadcn Dark Developer-First, WCAG 2.2 AA contrast, and zero-JS invariants across `src/css/tokens.css`, `src/css/base.css`, and `src/js/scroll-reveal.js` per `specs/003-projects-case-studies/research.md` Section 3 (zero new tokens; `--color-text-secondary` NEVER placed on `--color-bg-muted` [`4.17:1` FAIL] — especially in `<thead>`; `--color-text-tertiary` restricted to decorative hairlines only; interactive default borders `>= 5.52:1`; `.reveal-up` auto-observed by `src/js/scroll-reveal.js`; zero `src/js/projects.js` module)
- [ ] T004 Add `.projects__grain` to the shared SVG noise overlay selector list (`.hero__grain, .about__grain, .profile__grain, .projects__grain, .education__grain, .contact__grain`) in `src/css/base.css` without altering any other rule

**Checkpoint**: Baseline, shared contrast guardrails, and `.projects__grain` foundation are ready; `US1` (up to `T006`) and all of `US2` (`T010`–`T013`) can now execute in parallel.

---

## Phase 3: User Story 1 - Interactive Projects Summary Section on Home (`US-R2-01`, Priority: P1) — MVP

**GitHub Issue**: [#34](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/34)

**Goal**: Deliver `#projects` immediately after `#profile` and before `#education` inside `<main id="main-content">` in `src/index.html` using the **Dual Grid Tonal + Featured Lead Card** architecture (`src/css/projects.css`), presenting all 9 verified projects unfiltered in fixed priority order (`Flagship Case Studies`: `EasyEat` featured full-width lead card #1 + 2×2 grid of `RoomRTC`, `Engineering Portfolio`, `PSA & PMTool`, `Balatro Clone`; `Personal Backend Projects`: `Balatro Web`, `API-CRUD`, `Real-Time Chat`, `Sokoban`), strictly 6 compact synthesis elements per card, non-color-only tier and collaboration differentiation, verified `GitHub` (`9/9`) and conditional `Live Demo` links, pure HTML/CSS accessible stretched-link support for future published cards (`SPEC-03B` / `SPEC-04+`), and truthful non-navigable `Case study coming soon` protection across all 9 cards at the close of `SPEC-03` (`FR-001`–`FR-007`, `FR-019`, `FR-020`).

**Independent Test**: Serve `src/` via `python3 -m http.server 8000 --bind 127.0.0.1 --directory src`, open `/` on desktop (`1280px`, `1440px`, `1920px`) and mobile (`320px`, `360px`, `375px`), scan `#projects` in `< 30s`, confirm exact two-tier 9-project order (`EasyEat` featured full-width on top + 2×2 Flagship + 2×2 Personal) and 6 compact elements per card, verify non-color-only tier/collaboration cues, test every `GitHub` and conditional `Live Demo` link for zero `404`s, verify `9/9` unpublished anti-404 cues, run the temporary DevTools published stretched-link double-navigation test (and reload to discard), and verify WCAG 2.2 AA contrast, keyboard navigation, no-JS operability, and zero horizontal overflow (`quickstart.md` Sections 2.1–2.4 & 3 Scenarios A–B).

### Verification-First (Red) for User Story 1

> **NOTE: Run baseline checks FIRST and record current failures (Red) before creating `src/css/projects.css` or editing `src/index.html`.**

- [ ] T005 [US1] Run baseline Verification-First (Red) checks confirming `src/css/projects.css` and `#projects` are absent from `src/index.html` and recording failing Scenario A & B assertions (missing 9-project two-tier catalog with featured `EasyEat` lead card, missing `GitHub`/conditional `Live Demo` links, missing unpublished `Case study coming soon` status cues) per `specs/003-projects-case-studies/quickstart.md` Sections 2.1, 2.4, and 3 (Scenarios A & B)

### Implementation for User Story 1

- [ ] T006 [P] [US1] Create `src/css/projects.css` implementing the Shadcn Dark Developer-First **Dual Grid Tonal + Featured Lead Card** layout (`.projects` top gradient hairline `::before`, `.projects__inner`, evolutionary `.projects__header` with gold `.projects__rule`, `.projects__tier--flagship` 2-column grid of `--color-bg-raised` cards with `border-left: var(--rule-width) solid var(--color-accent)` [`1px` per `shadcn/SKILL.md` §3.4 & §4.2] and `--space-6` padding plus `.project-card--featured` spanning `grid-column: 1 / -1` on `> 900px` with `max-width: 72ch` on `.project-card__summary` and resetting to `grid-column: auto` at `<= 900px`, `.projects__tier--personal` 2×2 grid of `--color-bg-base` cards with `var(--rule-width)` `--rule-color` hairline and `--space-5` padding, non-color-only tier/collaboration badges [`.project-card__badge--flagship` reused for both `Featured Flagship` and `Flagship`, `--personal`, `--team` solid, `--individual` dashed], WCAG-verified stack tags, `.project-card__external` elevated at `position: relative; z-index: 2`, published `.project-card--published` stretched-link `.project-card__cta::after` at `z-index: 1` with `:has(.project-card__cta:focus-visible)` border highlight, non-navigable `.project-card--unpublished` + `.project-card__status` with zero clickable hover cue, responsive breakpoints `>= 1440px` / `<= 900px` / `<= 680px`, `>= 44x44px` mobile/touch targets, `prefers-reduced-motion: reduce`, `min-width: 0` overflow guards, and zero hardcoded color/radius/border-width literals) *(depends on T005; unblocked before T007)*
- [ ] T007 [US1] **Mandatory Pre-Implementation Gate (`FR-007`)** — Obtain direct manual owner confirmation from Valentino (strictly WITHOUT GitHub MCP lookup for these 7 projects) for all 7 `PENDING_OWNER_INPUT` GitHub repository URLs and conditional `Live Demo` URLs (`RoomRTC`, `PSA & PMTool`, `Balatro Clone`, `Balatro Web`, `API-CRUD`, `Real-Time Chat`, `Sokoban`), replace every `[FILL_...]` placeholder in the External URL Verification Registry inside `specs/003-projects-case-studies/plan.md`, and verify via `quickstart.md` Section 2.5 that all exposed external URLs (all 9 `GitHub` repos + all owner-confirmed `Live Demo` URLs) return non-`404` (`2xx`/`3xx` for `GitHub`; `2xx`/`3xx` or sleeping Render free-tier `503` for `Live Demo`; any `404` blocks closure) *(BLOCKS T008)*
- [ ] T008 [US1] Link `css/projects.css` in `<head>` (after `css/profile.css` and before `css/education.css`, adding zero new `<script>` tags) and insert `<section class="projects" id="projects" aria-labelledby="projects-heading">` immediately after `#profile` and before `#education` inside `<main id="main-content">` in `src/index.html` (leaving `#about` and `#profile` strictly untouched) containing both unfiltered tiers in exact `FR-002` order (`Flagship Case Studies`: `EasyEat` with `.project-card--featured` and `Featured Flagship` + `Team · 6` badges, `RoomRTC`, `Engineering Portfolio`, `PSA & PMTool`, `Balatro Clone`; `Personal Backend Projects`: `Balatro Web`, `API-CRUD`, `Real-Time Chat`, `Sokoban`), strictly 6 compact elements per card across all 9 cards with exact verified 1–2 sentence factual summaries and 4–5 stack tags from `specs/003-projects-case-studies/plan.md` Section 1.5, verified `GitHub` (`9/9`) and owner-confirmed conditional `Live Demo` links (`target="_blank" rel="noopener noreferrer"`, descriptive `aria-label`, zero dead stubs on non-deployed projects), `.project-card--unpublished` with `Case study coming soon` on all 9 cards (zero links to unpublished `projects/*.html` or `_template.html`), valid `<h2..h4>` hierarchy, compact `.reveal-up` cards, and zero nested interactive elements (depends on T006, T007)

### Verification (Green) for User Story 1

- [ ] T009 [US1] Run Verification (Green) checks against `src/index.html` and `src/css/projects.css` per `specs/003-projects-case-studies/quickstart.md` Sections 2.1–2.5 and 3 (Scenarios A & B), confirming exact 9-project order (`EasyEat` featured full-width #1 with `Featured Flagship` badge + 2×2 Flagship + 2×2 Personal), strictly 6 compact elements per card, zero filter controls, zero nested `<a>`, `9/9` reachable `GitHub` URLs (`0` `404`s) & non-`404` owner-confirmed `Live Demo` links (`503`/sleeping Render permitted in local QA, `404` blocked), `9/9` unpublished anti-404 cues, temporary DevTools stretched-link published-card verification (zero double navigation; discarded via reload), WCAG 2.2 AA contrast & `>= 44x44px` mobile touch targets, no-JS operability, and zero horizontal overflow (`320px`–`1920px`) (depends on T008)

**Checkpoint**: User Story 1 (MVP) is complete and independently verified.

---

## Phase 4: User Story 2 - Reusable Case-Study Page Template (`US-R2-02`, Priority: P1)

**GitHub Issue**: [#35](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/35)

**Goal**: Deliver the reusable, URL-shareable case-study page architecture (`src/css/case-study.css` and standalone `noindex, nofollow` reference blueprint `src/projects/_template.html`) featuring a prominent top return control to `../index.html#projects`, redundant conditional top action bar (`GitHub`, optional `Live Demo`, optional `Video Walkthrough`), single-DOM sticky desktop (`>= 1024px`) / native `<details>` mobile (`< 1024px`) in-page section index, all 8 canonical `F01`–`F06` semantic blocks (including visible Team Attribution Matrix and 100% Individual Solo-Ownership `Ownership Matrix` variants, `Why / Decision / Trade-off / Result` decision cards, `<pre><code>` & `<figure>` slots with local overflow containment, strictly optional `AI/SDD Process`, and evidence-adaptive `Testing & Debugging` sub-blocks), and a compact closing footer (`Projects` return + `Contact` jump, omitting Home's `Portfolio Status` map) with zero JS required and zero public links from `src/index.html` (`FR-008`–`FR-016`, `FR-019`, `FR-020`).

**Independent Test**: Open `http://127.0.0.1:8000/projects/_template.html` directly across desktop (`1280px`, `1440px`, `1920px`), tablet (`768px`, `1024px`), and mobile (`320px`, `360px`, `375px`), confirm `< 60s` location of return control, conditional action bar, in-page section index, all 8 canonical blocks (including both `F04` variants and `F03`/`F05` omission guidance), and compact closing footer; confirm `<meta name="robots" content="noindex, nofollow">`, prominent blueprint banner, zero links to `_template.html` from `src/index.html`, zero fabricated project claims/metrics, local scroll containment on long code lines / `.table-scroll` / diagrams (`scrollWidth <= clientWidth`), zero console errors, and 100% no-JS operability (`quickstart.md` Sections 2.1–2.4 & 3 Scenarios C–D).

### Verification-First (Red) for User Story 2

> **NOTE: Run baseline checks FIRST and record current failures (Red) before creating `src/css/case-study.css` or `src/projects/_template.html`. Unblocked immediately after Phase 2.**

- [ ] T010 [P] [US2] Run baseline Verification-First (Red) checks confirming `src/css/case-study.css` and `src/projects/_template.html` are absent (HTTP `404` at `/projects/_template.html` and failing Scenario C structural assertions) per `specs/003-projects-case-studies/quickstart.md` Sections 2.1, 2.3, and 3 (Scenario C)

### Implementation for User Story 2

- [ ] T011 [P] [US2] Create `src/css/case-study.css` consuming exclusively `src/css/tokens.css` variables via `var()` for all derived case-study pages (`.cs-blueprint-banner` warning tone `6.72:1`, `.cs-topbar` & `.cs-back-link`, `.cs-hero` & `.cs-actions` primary/secondary `>= 44px` button states with `>= 5.52:1` borders, `.cs-shell` two-column `14rem minmax(0, 1fr)` grid on `>= 1024px` with sticky `.cs-sidebar` [zero `overflow: hidden` on ancestors `body`/`.cs-main`/`.cs-shell`] and always-interactive `<details class="cs-toc-disclosure" open>` `<summary>` [zero `pointer-events: none`] collapsing cleanly above Block 1 at `< 1024px`, `.cs-section` `scroll-margin-top: var(--space-8)`, `.cs-prose` `max-width: 68ch`, `.cs-meta-grid`, `.cs-diagram` bordered frame + caption, `.table-scroll` local horizontal scroll + `.cs-ownership-table` [`min-width: 36rem`, `--color-bg-muted` `<thead>` with `--color-text-primary` `12.19:1`, WCAG-verified verb and `Excluded · Team-owned` danger-tint badges], `.cs-solo-ownership`, `.cs-decision` `Why / Decision / Trade-off / Result` grid, `.cs-code-panel` with `overflow-x: auto` `<pre>` and `tab-size: 2`, `.cs-debug-steps`, `.cs-lessons-grid`, self-contained compact `.cs-footer` [`.cs-footer__nav`, `.cs-footer__nav-link`, `.cs-footer__meta`, `.cs-footer__identity`, `.cs-footer__links`, `.cs-footer__link`] with `>= 44px` mobile/touch targets on `.cs-toc__link` and `.cs-footer__link`, `@media print` rules hiding `.cs-blueprint-banner`/`.cs-topbar`/`.cs-sidebar` and linearizing `.cs-shell`, `prefers-reduced-motion: reduce`, and zero raw color/radius/border-width literals) (depends on T010)
- [ ] T012 [P] [US2] Create standalone reference blueprint `src/projects/_template.html` with `<meta name="robots" content="noindex, nofollow" />`, `<meta name="description">`, `<meta name="author">`, and `<meta name="theme-color" content="#0b0b0d" />` (plus authoring comments for `SPEC-03B`/`04`/`06`/`07` and `US-R4-02` Open Graph metadata), relative stylesheets (`../css/tokens.css`, `../css/base.css`, `../css/case-study.css`), zero `<script>` tags, `.skip-link`, prominent `.cs-blueprint-banner`, top return link to `../index.html#projects`, `.cs-hero` (title `<h1>`, tier/collaboration badges, executive abstract, verified stack, and redundant conditional action bar slots `GitHub`/`Live Demo`/`Video Walkthrough` pointing to `#template-action-notes` WITHOUT `target="_blank"`, with descriptive template-note `aria-label`s, an HTML comment documenting `target="_blank" rel="noopener noreferrer"` for published pages, zero `404`s, and zero fabricated external URLs), single-DOM `<nav class="cs-toc" aria-label="Case study sections">` inside `<details class="cs-toc-disclosure" open>`, all 8 canonical blocks inside `.cs-content` populated strictly with neutral labeled structural placeholders without duplicating `.cs-hero` (`#overview` complementary operational context `<dl class="cs-meta-grid">` + `#template-action-notes`, `#problem`, `#architecture` with semantic SVG/flow `<figure>` slot, `#ownership` rendering both visible Team Attribution Matrix with all 7 evidence-backed auditable action verbs [`Led`, `Authored`, `Implemented`, `Contributed to`, `Proposed`, `Diagnosed`, `Collaborated on`] + `Excluded · Team-owned` row and 100% Individual Solo-Ownership Variant B with explicit variant selection comments, `#deep-dive` with `Why / Decision / Trade-off / Result` + long neutral placeholder `<pre><code>` line for mobile scroll QA, strictly optional `#ai-sdd` with core sub-blocks + optional 4th `Team Coordination & Spec Handoff` sub-block for team-scale SDD [`EasyEat`] and truthfulness removal comments, evidence-adaptive `#testing-debugging` with 3 independent sub-blocks `7A`/`7B`/`7C` and omission comments, and `#lessons`), and compact closing `<footer class="cs-footer">` (`.cs-footer__nav-link` to `../index.html#projects` and `../index.html#contact` + `.cs-footer__links`/`.cs-footer__link` identity/professional links while omitting Home's `Portfolio Status` map) (depends on T010)

### Verification (Green) for User Story 2

- [ ] T013 [US2] Run Verification (Green) checks against `src/projects/_template.html` and `src/css/case-study.css` per `specs/003-projects-case-studies/quickstart.md` Sections 2.1–2.4 and 3 (Scenarios C & D), confirming `noindex, nofollow` + blueprint banner, zero links from `src/index.html` to `_template.html`, working top return link to `../index.html#projects` and closing footer links to `#projects`/`#contact`, sticky desktop TOC (`>= 1024px`) and always-interactive `<details class="cs-toc-disclosure" open>` across `< 1024px` <-> `>= 1024px` resizes (never trapped closed), zero `.cs-hero` / `#overview` duplication, all 8 blocks + dual `F04` variants (all 7 auditable verbs) + `F03` (including optional `Team Coordination & Spec Handoff` sub-block) / `F05` adaptability guidance, local horizontal scrolling inside `<pre>`, `.table-scroll`, and `<figure>` with `scrollWidth <= clientWidth` across `320px`–`1920px`, zero fabricated claims/metrics, zero console errors, and 100% no-JS operability (depends on T011, T012)

**Checkpoint**: User Stories 1 and 2 are both complete and independently verified.

---

## Phase 5: User Story 3 - Synchronized Portfolio Status and Release R2 Traceability Continuity (Priority: P2)

**GitHub Issue**: [#36](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/36)

**Goal**: Synchronize `#footer`'s `Portfolio Status` map in `src/index.html` to `6` navigable `Currently Available` links (adding `Projects` -> `#projects` in exact USM order) and `2` non-interactive `In Development` indicators (`Engineering Practices`, `Algorithms & Data Structures`), keep `#about` strictly untouched until `SPEC-05`, and synchronize `docs/producto/PORTFOLIO_TRACEABILITY.md` and `README.md` with the live site (`FR-017`, `FR-018`, `SC-006`).

**Independent Test**: Inspect `#footer` on `/` (`6` navigable links including working `#projects` jump + `2` non-interactive `In Development` items), run `git diff` confirming `#about` is untouched, and audit `docs/producto/PORTFOLIO_TRACEABILITY.md` (neutral professional Spanish) and `README.md` line-by-line against the live site (`quickstart.md` Section 3 Scenario E).

### Verification-First (Red) for User Story 3

> **NOTE: Audit live `#footer`, `#about`, and repository docs FIRST to record current Release R1 drift (Red) before updating them.**

- [ ] T014 [US3] Run baseline Verification-First (Red) audit against `src/index.html#footer`, `docs/producto/PORTFOLIO_TRACEABILITY.md`, and `README.md` per `specs/003-projects-case-studies/quickstart.md` Section 3 (Scenario E), confirming current `5/3` `Footer` status (`Projects` still under `In Development`), undocumented live navigable `Footer` links, absent `SPEC-03` design decision tables, and unchecked `[ ] Projects` in `README.md`

### Implementation for User Story 3

- [ ] T015 [P] [US3] Update `.footer__status-map` inside `#footer` in `src/index.html` to move `Projects` into `Currently Available` as `<a class="footer__status-link" href="#projects">Projects</a>` immediately after `Engineering Profile` and before `Education` (6 navigable links total: `Hero`, `About / Engineering Identity`, `Engineering Profile`, `Projects`, `Education`, `Contact`) while keeping `Engineering Practices` and `Algorithms & Data Structures` under `In Development` as 2 non-interactive `<span>` items, preserving `#about` completely unmodified (depends on T009, T014)
- [ ] T016 [P] [US3] Update `docs/producto/PORTFOLIO_TRACEABILITY.md` (neutral professional Spanish): update header `Scope actual` (`HERO (Section 01) · ABOUT (Section 02) · ENGINEERING PROFILE (Section 03) · PROJECTS (Section 04) · EDUCATION (Section 07) · CONTACT (Section 08) · FOOTER · CASE STUDY TEMPLATE`) and `Ultima actualizacion`; reconcile all stale pre-`v1.1.0` paths and notes (`DEP-01`–`DEP-04` `src/` prefixes, `MIS-01`/`HERO`/`FOOTER` CV repo path `src/assets/valentino_carmona_cv.pdf` & HTML `href="assets/valentino_carmona_cv.pdf"`, `HERO` `<main>` active section scope, `MIS-02` GitHub Actions `src/` deploy, `MIS-03` `src/img/og-preview.png`, and `ENGINEERING PROFILE` clarification distinguishing `SPEC-03`'s case-study sticky TOC from `SPEC-08`'s deferred extended Documentation UI); add Section 3 design decision tables for `PROJECTS (Section 04)` and `PLANTILLA DE CASO DE ESTUDIO (src/projects/_template.html)`; and update `FOOTER` table to record the live navigable `Currently Available` link behavior (6 navigable links + 2 non-interactive `In Development` indicators) (depends on T009, T013, T014)
- [ ] T017 [P] [US3] Update `README.md` `Structure` tree under `src/` to include `src/css/projects.css`, `src/css/case-study.css`, and `src/projects/_template.html` (labeled as internal unlinked blueprint), and check `[x] Projects` under `Sections (in progress)` (6 of 8 active sections) (depends on T009, T013, T014)

### Verification (Green) for User Story 3

- [ ] T018 [US3] Run Verification (Green) Scenario E checks across `src/index.html` (`#footer` 6/2 count, working `#projects` anchor navigation, and `git diff` confirming `#about` and `#profile` untouched), `docs/producto/PORTFOLIO_TRACEABILITY.md`, and `README.md` per `specs/003-projects-case-studies/quickstart.md` Section 3 (Scenario E) (depends on T015, T016, T017)

**Checkpoint**: All three User Stories (`US1`–`US3`) are complete and independently verified.

---

## Phase 6: Polish & Cross-Cutting Quality Gates

**GitHub Issue**: [#37](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/37)

**Purpose**: Run final cross-story deterministic static audits, full multi-viewport browser and WCAG 2.2 AA QA across both `/` and `/projects/_template.html`, and complete the five mandatory Constitutional Definition of Done gates before closing `SPEC-03`.

- [ ] T019 Run all deterministic static verification commands (expected file presence & zero `src/js/projects.js`, token compliance in `src/css/projects.css` and `src/css/case-study.css`, comment-stripped anti-hype / `CI`-only / RoomRTC `F04` boundary / zero placeholder URLs / `_template.html` unlinked & `noindex, nofollow` isolation, zero nested interactive elements, and deterministic HTTP reachability check verifying `0` `404`s across all `GitHub` and `Live Demo` links) from `specs/003-projects-case-studies/quickstart.md` Sections 2.1–2.5 across `src/index.html`, `src/css/*.css`, and `src/projects/_template.html`
- [ ] T020 Execute full multi-viewport browser & accessibility QA over local HTTP (`python3 -m http.server 8000 --bind 127.0.0.1 --directory src`) across all 9 viewports (`320px`, `360px`, `375px`, `768px`, `900px`, `1024px`, `1280px`, `1440px`, `1920px`) on both `/` and `/projects/_template.html`, verifying `scrollWidth <= clientWidth` everywhere (including long `<pre><code>` lines, `.table-scroll` ownership tables, and `<figure>` diagrams), WCAG 2.2 AA contrast & non-color-only cues, full keyboard traversal + visible `:focus-visible` outlines, `>= 44x44px` mobile/touch targets, `prefers-reduced-motion: reduce`, JavaScript-disabled operability, `0` `404`s, and `0` console errors per `specs/003-projects-case-studies/quickstart.md` Section 3 (Scenarios A–E)
- [ ] T021 Complete final editorial truthfulness, authorship integrity, and 5-gate constitutional Definition of Done sign-off across `src/index.html`, `src/css/base.css`, `src/css/projects.css`, `src/css/case-study.css`, `src/projects/_template.html`, `docs/producto/PORTFOLIO_TRACEABILITY.md`, and `README.md` against `.specify/memory/constitution.md` `v1.2.0`, `.agents/skills/shadcn/SKILL.md`, and `specs/003-projects-case-studies/spec.md` (`SC-001`–`SC-007`)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately (`T001`, `T002` in parallel).
- **Phase 2 (Foundational)**: Depends on Phase 1 completion (`T003` -> `T004`) — **BLOCKS** all User Story phases (`US1`–`US3`).
- **Phase 3 (`US1`, P1 MVP)** and **Phase 4 (`US2`, P1)**: Both unlock immediately after Phase 2. `US2` (`T010`–`T013`) touches completely disjoint files (`src/css/case-study.css`, `src/projects/_template.html`) and requires zero external project URLs, so it can execute completely in parallel with `US1`'s `T005`–`T006` even while `T007` (`FR-007` External URL Verification Gate) is pending owner input.
- **Phase 5 (`US3`, P2)**: Depends on `US1` (`T009`) for `src/index.html#footer` sequencing (`T015`) and on `US1` + `US2` design completion so `PORTFOLIO_TRACEABILITY.md` (`T016`) and `README.md` (`T017`) match the implemented files 1:1.
- **Phase 6 (Polish & Cross-Cutting QA)**: Depends on Phases 3–5 completion (`T019` -> `T020` -> `T021`).

### User Story Dependencies

- **User Story 1 (`US1`, P1 — MVP)**: Depends on Phase 2 and on the mandatory `FR-007` External URL Gate (`T007`) before editing `src/index.html#projects` (`T008`). Independently testable via Scenarios A & B.
- **User Story 2 (`US2`, P1)**: Depends ONLY on Phase 2 (zero dependency on `US1` or `FR-007`). Independently testable via Scenarios C & D at `/projects/_template.html`.
- **User Story 3 (`US3`, P2)**: Depends on `US1` (`T009`) and `US2` (`T013`) so `#footer` links to a live `#projects` section and documentation reflects both completed deliverables. Independently testable via Scenario E.

### Within Each User Story (Red -> Green TDD Cycle)

1. Run **Verification-First (Red)** baseline assertions (`quickstart.md`) and confirm failures before writing code.
2. Execute `[P]` disjoint stylesheet/template/documentation tasks concurrently where dependencies allow (`T007` gates `T008` in `US1`).
3. Run **Verification (Green)** assertions confirming all failing baseline checks now pass before closing the story.

---

## Parallel Opportunities & Examples

### Phase 1 (Setup)
```text
# Run concurrently (read-only baseline verification across disjoint artifacts):
T001: Verify post-SPEC-02 static baseline & local HTTP preview (src/)
T002: Audit pre-SPEC-03 documentation state in docs/producto/PORTFOLIO_TRACEABILITY.md and README.md
```

### Unblocked Wave After Phase 2 (While `T007` Awaits `FR-007` External URLs)
```text
# Run concurrently across completely disjoint files:
T006 [US1]: Create src/css/projects.css (Dual Grid Tonal + stretched-link + unpublished guard)
T010 [US2]: Run Red baseline checks for src/css/case-study.css & src/projects/_template.html
  -> then in parallel:
  T011 [US2]: Create src/css/case-study.css
  T012 [US2]: Create src/projects/_template.html
  -> then T013 [US2]: Verify US2 Green independently at /projects/_template.html
```

### Phase 5 (User Story 3 — Footer & Traceability Sync)
```text
# Run concurrently after T014 Red audit and T009/T013 completion (3 completely disjoint files):
T015 [US3]: Update #footer Portfolio Status (6 navigable / 2 in development) in src/index.html
T016 [US3]: Synchronize docs/producto/PORTFOLIO_TRACEABILITY.md (Projects, Template, Footer, MIS-01 path)
T017 [US3]: Synchronize README.md (src/ tree and 6/8 active sections)
```

---

## Implementation Strategy

### Unblocked-First Path (When `FR-007` URLs Are Not Yet Supplied)
1. Complete **Phase 1: Setup** (`T001`–`T002`) and **Phase 2: Foundational** (`T003`–`T004`).
2. Execute **US1 CSS (`T005` -> `T006`)** and all of **Phase 4: US2 (`T010`–`T013`)** completely — verifying `/projects/_template.html` and `src/css/case-study.css` end-to-end.
3. Pause at **`T007` (`FR-007` External URL Verification Gate)** until Valentino supplies/confirms the 7 remaining GitHub and Live Demo URLs.
4. Complete **`T008` -> `T009`** (`US1` MVP live on `src/index.html#projects`), then **Phase 5: US3 (`T014`–`T018`)**, then **Phase 6: Polish & Cross-Cutting QA (`T019`–`T021`)**.

### MVP-First Sequential Path (Once `FR-007` URLs Are Confirmed)
1. Complete **Phase 1** (`T001`–`T002`) + **Phase 2** (`T003`–`T004`).
2. Complete **Phase 3: US1 (`#projects` on Home)** (`T005`–`T009`) -> **STOP and VALIDATE** independently (MVP).
3. Complete **Phase 4: US2 (`src/projects/_template.html` + `src/css/case-study.css`)** (`T010`–`T013`) -> **STOP and VALIDATE** independently.
4. Complete **Phase 5: US3 (`Footer` + `PORTFOLIO_TRACEABILITY.md` + `README.md`)** (`T014`–`T018`) -> **STOP and VALIDATE** independently.
5. Run **Phase 6: Polish & Cross-Cutting Quality Gates** (`T019`–`T021`) -> Full 5-gate constitutional sign-off closing `SPEC-03` and unlocking `SPEC-03B` (`EasyEat` deep case study) followed by `SPEC-04` (`RoomRTC` and `Engineering Portfolio` case studies).

---

## Notes

- `[P]` marks strictly parallelizable tasks touching disjoint files with zero dependency on incomplete tasks in the same wave.
- `[US1]`–`[US3]` map 1:1 to the three User Stories in [spec.md](spec.md).
- Zero out-of-scope work (authoring individual case-study copy [`SPEC-03B`/`04`/`06`/`07`], linking `About` pillars [`SPEC-05`] or modifying `Engineering Profile` `#profile` / adding `Testcontainers` to `#profile` [`SPEC-09`], interactive `#projects` filters/search, `Engineering Practices`, `Algorithms & Data Structures`, `Global Nav`, `MIS-03` `og:image`, or `src/js/projects.js`) is included.
- Commit cleanly per completed phase or logical story increment during `/speckit-implement`.
