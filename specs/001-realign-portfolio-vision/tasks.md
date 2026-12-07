---
description: "Atomic, dependency-ordered implementation tasks for SPEC-01 (US-R1-01)"
---

# Tasks: Realign Hero, About, and Footer to the New Product Vision

**Input**: Design documents from `specs/001-realign-portfolio-vision/`  
**Prerequisites**: [plan.md](plan.md) (required), [spec.md](spec.md) (required), [research.md](research.md), [quickstart.md](quickstart.md)  
**Source User Story**: `US-R1-01` (Release R1 · Activity A01 · Scope: Product Vision, `F03`)

**Verification Strategy (Red-Green without extra dependencies)**: Per `.specify/memory/constitution.md` (Principle IV, zero build tools or test frameworks) and confirmed product-owner direction, no external test runner or `tests/` directory is added to this static repository. Instead, each User Story phase begins with a **Verification-First (Red)** baseline run using the deterministic PowerShell scans and browser/DevTools checks in [quickstart.md](quickstart.md) before modifying code, followed by implementation and a **Verification (Green)** pass.

**Organization**: Tasks are grouped by the four prioritized User Stories in [spec.md](spec.md) (`US1` P1 MVP, `US2` P1, `US3` P2, `US4` P2) so each story can be implemented and validated independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (disjoint files, no dependency on incomplete tasks in the same phase)
- **[Story]**: User story mapping (`[US1]`, `[US2]`, `[US3]`, `[US4]`) — used strictly in User Story phases
- Every task includes exact repository-relative file paths

## Path Conventions

Flat static web repository at root: `index.html`, `css/*.css`, `js/*.js`, `docs/valentino_carmona_cv.pdf`, `docs/producto/PORTFOLIO_TRACEABILITY.md`, `README.md`, and `.nojekyll`.

---

## Phase 1: Setup (Shared Infrastructure)

**GitHub Issue**: [#2](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/2)

**Purpose**: Establish static GitHub Pages deployment marker and verify immutable baseline assets before editing UI code.

- [X] T001 Create empty GitHub Pages static-serving marker file in `.nojekyll`
- [X] T002 [P] Verify single CV PDF asset exists, is non-empty, and is readable at `docs/valentino_carmona_cv.pdf` per `specs/001-realign-portfolio-vision/quickstart.md` Section 2.1

---

## Phase 2: Foundational (Blocking Prerequisites)

**GitHub Issue**: [#3](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/3)

**Purpose**: Complete the shared `SPEC-01` constitutional `shadcn` dark visual foundation (`Geist` + `--radius-sm`/`--radius-md`) and semantic `<main>` page landmark required by all four User Stories.

**CRITICAL**: No User Story implementation may begin until Phase 2 is complete.

- [X] T003 Remove `--font-editorial`, add `--radius-sm: 4px` and `--radius-md: 6px`, update header comment to Shadcn Dark Developer-First, and document `--color-text-tertiary` as decorative-only in `css/tokens.css`
- [X] T004 Migrate `h1`–`h6` typography defaults to upright `var(--font-sans)` (`font-weight: var(--weight-semibold)`, `font-style: normal`) and replace hardcoded `2px` border-radius literals with `var(--radius-sm)` in `css/base.css` (depends on T003)
- [X] T005 [P] Remove `EB Garamond` from the Google Fonts `<link>` (retaining only `Geist` `300;400;500;600` and `DM Mono` `300;400;500`) and wrap `<section id="hero">` and `<section id="about">` inside a single `<main id="main-content">` landmark in `index.html`

**Checkpoint**: Shared typography tokens, geometry tokens, font loading, and semantic `<main>` landmark are ready; User Story phases can now execute.

---

## Phase 3: User Story 1 - First Impression and Professional Positioning in Hero (Priority: P1) — MVP

**GitHub Issue**: [#4](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/4)

**Goal**: Enable evaluators (`R01`, `R02`, `R03`) to identify Valentino Carmona, his realigned Backend Software Engineering + AI-assisted SDD positioning, in-progress FIUBA/UBA student status, and operational direct access controls (`GitHub`, `LinkedIn`, `Email`, `Download CV`) in under 30 seconds across desktop and mobile, aligned with `<title>` and meta descriptions (`FR-001`, `FR-002`, `FR-003`, `FR-012`, `FR-013`).

**Independent Test**: Serve locally over HTTP (`python -m http.server 8080`), open `index.html` on desktop (`1280px`, `1440px`, `1920px`) and mobile (`360px`, `390px`), run a `< 30s` scan of `#hero` and `<head>` metadata, verify `>= 4.5:1` contrast and keyboard operability of all four Hero controls, and confirm crisp single-delay reveal (`quickstart.md` Scenario A).

### Verification-First (Red) for User Story 1

> **NOTE: Run baseline checks FIRST and record current failures before editing Hero files.**

- [X] T006 [US1] Run baseline Hero, metadata, contrast (`2.25:1` on `.hero__credential`), and timing checks against `index.html`, `css/hero.css`, and `js/hero.js` per `specs/001-realign-portfolio-vision/quickstart.md` Sections 2.2, 2.3, and 3 (Scenario A)

### Implementation for User Story 1

- [X] T007 [US1] Update `<title>`, `meta[name="description"]`, `meta[property="og:title"]`, `meta[property="og:description"]`, `.hero__kicker` (`Backend Software Engineering · AI-Assisted SDD`), `.hero__statement`, and accessible labels on `GitHub`, `LinkedIn`, and `Email` links (preserving `Valentino Carmona`, `Computer Engineering Student · FIUBA / UBA`, untouched `og:image`, and leaving `Download CV` standardization to `T020`) in `index.html`
- [X] T008 [P] [US1] Update header comment to `Shadcn Dark Developer-First`, migrate `.hero__name` to upright `var(--font-sans)` (`--weight-semibold`), tune `.hero__statement` `max-width`, remediate `.hero__credential` color from `--color-text-tertiary` to `var(--color-text-secondary)` (`5.76:1`), add `var(--radius-sm)` and `:active` states on `.hero__cv-btn`/`.hero__link`, and enforce `>= 24x24px` desktop target size, `>= 44x44px` mobile touch targets, and `flex-wrap` overflow protection in `css/hero.css`
- [X] T009 [P] [US1] Fix the double-delay reveal bug by applying `transitionDelay` once and triggering `.is-visible` inside a double `requestAnimationFrame` (preventing initial-frame transition coalescing), and remove the unused `DURATION` constant in `js/hero.js`

### Verification (Green) for User Story 1

- [ ] T010 [US1] Re-run Scenario A, `< 30s` scan, contrast, keyboard focus, and zero-overflow checks across desktop and mobile viewports against `index.html`, `css/hero.css`, and `js/hero.js` per `specs/001-realign-portfolio-vision/quickstart.md`

**Checkpoint**: User Story 1 (MVP) is complete and independently verified.

---

## Phase 4: User Story 2 - Applied AI/SDD Practice and Integrated Technical Interests in About (Priority: P1)

**GitHub Issue**: [#5](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/5)

**Goal**: Reframe `About` so Spec-Driven Development (SDD) and agentic AI appear explicitly as applied human-supervised engineering practice rather than exploration, integrate all seven technical focus areas (`software design`, `systems`, `protocols`, `concurrency`, `state`, `agentic AI`, `SDD`), remove all `Interests` section/class traces, and preserve the three engineering pillars and motto without unpublished links or retroactive SDD attribution (`FR-004`, `FR-005`, `FR-006`, `FR-012`, `FR-013`).

**Independent Test**: Read `#about` end-to-end in `index.html`, confirm zero occurrences of `"Currently exploring"`, `"exploring"`, or standalone `Interests` in rendered UI and CSS, verify all three pillars and motto remain factual and link-free, and confirm `>= 5.76:1` contrast and zero overflow across desktop and mobile (`quickstart.md` Scenario B).

### Verification-First (Red) for User Story 2

> **NOTE: Run baseline checks FIRST and record current exploratory copy, `.about__interests*`, and contrast failures before editing About files.**

- [ ] T011 [US2] Run baseline `About` wording, `.about__interests*`, and contrast (`2.25:1` on `.about__pillar-evidence` and `.about__motto-text`) checks against `index.html` and `css/about.css` per `specs/001-realign-portfolio-vision/quickstart.md` Sections 2.2 and 3 (Scenario B)

### Implementation for User Story 2

- [ ] T012 [US2] Realign `.about__statement` and `.about__body` to incorporate AI-assisted development under SDD and runtime fundamentals, preserve the three pillars (`01 Understand`, `02 Design`, `03 Go Deep`) and Latin motto (adding `role="note"` on `.about__motto` for valid ARIA) without unpublished case-study links or retroactive SDD claims, update the section HTML comment, and replace `.about__interests*` with the locked `.about__practice` / `.about__practice-label` (`Applied Practice & Technical Focus`) / `.about__practice-summary` / `.about__practice-list` / `.about__practice-item` / `.about__practice-sep` contract framing human-supervised SDD/agentic AI and all seven technical focus areas in `index.html`
- [ ] T013 [P] [US2] Update header/section comments to `Shadcn Dark Developer-First`, migrate `.about__heading`, `.about__statement`, and `.about__pillar-statement` to upright `var(--font-sans)`, replace `.about__media` `outline` with `border: var(--rule-width) solid var(--rule-color)` + `border-radius: var(--radius-md)` (preserving the bordered frame on mobile `<= 680px` and removing dead `outline: none;`), remediate `.about__pillar-evidence` and `.about__motto-text` to `var(--color-text-secondary)` (`5.76:1`), implement the locked `.about__practice`, `.about__practice-label`, `.about__practice-summary`, `.about__practice-list`, `.about__practice-item`, and `.about__practice-sep` selectors (including `@media (max-width: 680px)`), and remove unused `.about__section-label` and `.about__motto-text em` rules in `css/about.css`

### Verification (Green) for User Story 2

- [ ] T014 [US2] Re-run Scenario B, deprecated-term scan (`0` matches for `"Currently exploring"` / `about__interests`), and `About` contrast/responsive checks against `index.html` and `css/about.css` per `specs/001-realign-portfolio-vision/quickstart.md`

**Checkpoint**: User Stories 1 and 2 are both complete and independently verified.

---

## Phase 5: User Story 3 - Up-to-Date Section Map in Footer and Positioning Consistency (Priority: P2)

**GitHub Issue**: [#6](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/6)

**Goal**: Streamline `Footer`'s `Portfolio Status` to display exclusively the eight active USM content sections as non-interactive read-only indicators (`2` `Currently Available`, `6` `In Development`), eliminate `Selected Projects`, `Personal Backend Projects`, and `Interests`, align `.footer__discipline` with `Hero`, and remediate `Footer` semantic headings, contrast, and touch targets (`FR-007`, `FR-008`, `FR-009`, `FR-012`, `FR-013`).

**Independent Test**: Scroll to `#footer`, verify exact 1:1 match with the 8 USM sections (`0` anchor tags inside `.footer__status-map`), confirm `.footer__discipline` mirrors `Hero`, verify `<h2>`/`<h3>` semantics, `>= 5.76:1` contrast across all footer labels (with primary/secondary visual separation between Available and In Development), and confirm zero overflow down to `360px` (`quickstart.md` Scenario C).

### Verification-First (Red) for User Story 3

> **NOTE: Run baseline checks FIRST and record obsolete status labels, `<p>` heading semantics, and `2.25:1` contrast failures before editing Footer files.**

- [ ] T015 [US3] Run baseline `Footer` section-map, semantic heading, and contrast checks against `index.html` and `css/footer.css` per `specs/001-realign-portfolio-vision/quickstart.md` Sections 2.2 and 3 (Scenario C)

### Implementation for User Story 3

- [ ] T016 [US3] Promote `#footer-status-heading` to `<h2>` and status group labels to `<h3>`, replace `.footer__status-map` items with the exact 8 non-interactive USM sections (`Hero`, `About / Engineering Identity` under `Currently Available`; `Engineering Profile`, `Projects`, `Engineering Practices`, `Algorithms & Data Structures`, `Education`, `Contact` under `In Development`), update `.footer__discipline` to `Backend Software Engineering · AI-Assisted SDD`, and update static `#footer-year` fallback to `2026` in `index.html`
- [ ] T017 [P] [US3] Update header comment to `Shadcn Dark Developer-First`, migrate `.footer__name` to upright `var(--font-sans)`, preserve monospace styling on `h2.footer__status-label` and `h3.footer__status-group-label`, elevate `.footer__status-item--available` to `var(--color-text-primary)` (`16.84:1`), remediate `.footer__status-item--dev`, `.footer__location`, `.footer__motto`, `.footer__copyright` (removing `opacity: 0.6`), and `.footer__cv-btn` default border (`5.76:1`, WCAG 2.2 AA 1.4.11) to `var(--color-text-secondary)`, add `var(--radius-sm)` and `:active` states, replace hardcoded icon/font literals, and enforce `>= 24x24px` desktop target size and `>= 44x44px` mobile touch targets in `css/footer.css`

### Verification (Green) for User Story 3

- [ ] T018 [US3] Re-run Scenario C (`0` links inside `.footer__status-map`, exact 8 USM items, Hero/Footer symmetry) and `Footer` WCAG/responsive checks against `index.html` and `css/footer.css` per `specs/001-realign-portfolio-vision/quickstart.md`

**Checkpoint**: User Stories 1, 2, and 3 are all complete and independently verified.

---

## Phase 6: User Story 4 - Direct, Consistent, and Traceable CV Download (Priority: P2)

**GitHub Issue**: [#7](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/7)

**Goal**: Guarantee that both `Download CV` triggers (`Hero` and `Footer`) directly download the sole verified CV document (`docs/valentino_carmona_cv.pdf`) with zero nonexistent language selectors, and synchronize `docs/producto/PORTFOLIO_TRACEABILITY.md` (`MIS-01`, `DEP-04` factual note, scope, and `SPEC-01` decisions) and `README.md` with the live site (`FR-010`, `FR-011`, `FR-012`).

**Independent Test**: Trigger `Download CV` from both `#hero` and `#footer` over local HTTP confirming HTTP `200` download of `docs/valentino_carmona_cv.pdf`, verify all external/email links and `0` console errors, and audit `docs/producto/PORTFOLIO_TRACEABILITY.md` and `README.md` line-by-line against the live repository (`quickstart.md` Scenario D & Section 5).

### Verification-First (Red) for User Story 4

> **NOTE: Audit live CV links against `PORTFOLIO_TRACEABILITY.md` and `README.md` FIRST to confirm current `MIS-01` and documentation drift.**

- [ ] T019 [US4] Audit `#hero` and `#footer` `Download CV` triggers in `index.html` against `docs/valentino_carmona_cv.pdf`, `docs/producto/PORTFOLIO_TRACEABILITY.md` (`MIS-01`), and `README.md` per `specs/001-realign-portfolio-vision/quickstart.md` Sections 3 (Scenario D) and 5

### Implementation for User Story 4

- [ ] T020 [US4] Standardize both `Download CV` anchors (`.hero__cv-btn` and `.footer__cv-btn`) with `href="docs/valentino_carmona_cv.pdf"`, `aria-label="Download CV (PDF)"`, and `download`, confirming zero dropdown markup or missing-file selectors in `index.html`
- [ ] T021 [P] [US4] Reconcile `MIS-01` to single-file direct download of `docs/valentino_carmona_cv.pdf`, update scope header (`HERO (Section 01) · ABOUT (Section 02) · FOOTER`) and date (`2026-12-07`), update `DEP-02` (aligned Hero statement and `.about__practice` sub-block), correct the factual note on `DEP-04` (`.hero__scroll` does not currently exist; keep `EN_ESPERA`), add the missing `### FOOTER` decision table in Section 3, correct Hero animation duration (`640ms` -> `700ms`), mark the `SPEC-01` pending visual migration block as completed, and record all `SPEC-01` decisions (Hero/About/Footer realignment, `Interests` removal, `Geist` + radii migration, WCAG 2.2 AA contrast & `.footer__cv-btn` border remediation, semantic landmarks, `js/hero.js` fix) in `docs/producto/PORTFOLIO_TRACEABILITY.md`
- [ ] T022 [P] [US4] Update positioning summary, directory structure (`.nojekyll`, `css/footer.css`, `img/escudo-de-armas.png`, single `docs/valentino_carmona_cv.pdf`, `img/og-preview.png` noted for Release 4), design system section (`Shadcn Dark Developer-First`, `Geist` + `DM Mono`), and active 8-section USM checklist (removing obsolete `_en`/`_es` CV steps) in `README.md`

### Verification (Green) for User Story 4

- [ ] T023 [US4] Re-run Scenario D (HTTP `200` direct PDF download from `#hero` and `#footer`, link validation, `0` console errors) and Section 5 documentation sync audit against `index.html`, `docs/valentino_carmona_cv.pdf`, `docs/producto/PORTFOLIO_TRACEABILITY.md`, and `README.md` per `specs/001-realign-portfolio-vision/quickstart.md`

**Checkpoint**: All four User Stories (`US1`–`US4`) are complete and independently verified.

---

## Phase 7: Polish & Cross-Cutting Quality Gates

**GitHub Issue**: [#8](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/8)

**Purpose**: Run final cross-story automated scans, full viewport/accessibility QA, and the five mandatory constitutional Definition of Done gates before closing `SPEC-01`.

- [ ] T024 Run all automated static PowerShell verification commands (`.nojekyll`, CV asset, deprecated terms, anti-hype scan, zero stray hex literals) from `specs/001-realign-portfolio-vision/quickstart.md` Sections 2.1–2.4 across `index.html`, `css/*.css`, and `docs/`
- [ ] T025 Execute full browser end-to-end QA over local HTTP (`python -m http.server 8080`) verifying zero horizontal overflow (`360px`, `390px`, `680px`, `768px`, `1280px`, `1440px`, `1920px`), full keyboard-only traversal (`Tab`/`Shift+Tab`/`Enter` + visible `:focus-visible`), `prefers-reduced-motion: reduce`, computed WCAG 2.2 AA contrast (`>= 4.5:1` all visible text, `>= 3:1` `.footer__cv-btn` default border), `>= 24x24px` desktop and `>= 44x44px` mobile hit targets, `Geist`/`DM Mono` rendering, zero 404s, and zero console errors per `specs/001-realign-portfolio-vision/quickstart.md` Sections 3–4
- [ ] T026 Complete final editorial truthfulness, authorship integrity, and 5-gate constitutional sign-off across `index.html`, `docs/producto/PORTFOLIO_TRACEABILITY.md`, and `README.md` against `.specify/memory/constitution.md` v1.0.0 and `docs/producto/evidencia-y-reglas.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately (`T001`, `T002`).
- **Phase 2 (Foundational)**: Depends on Phase 1 completion (`T003` -> `T004`, with `T005` parallel) — **BLOCKS** all User Story phases (`US1`–`US4`).
- **Phase 3 (`US1` P1 MVP)** -> **Phase 4 (`US2` P1)** -> **Phase 5 (`US3` P2)** -> **Phase 6 (`US4` P2)**: All depend on Phase 2 completion. Because `US1`, `US2`, `US3`, and `US4` each modify distinct sections of `index.html`, execute `index.html` tasks sequentially (`T007` -> `T012` -> `T016` -> `T020`) to avoid merge conflicts, while running each story's disjoint CSS/JS/doc tasks in parallel (`[P]`).
- **Phase 7 (Polish & Cross-Cutting QA)**: Depends on Phases 3–6 completion (`T024` -> `T025` -> `T026`).

### User Story Dependencies

- **User Story 1 (`US1`, P1 — MVP)**: Depends only on Phase 2. Independently testable via Scenario A.
- **User Story 2 (`US2`, P1)**: Depends only on Phase 2. Independently testable via Scenario B.
- **User Story 3 (`US3`, P2)**: Depends only on Phase 2 (aligns `.footer__discipline` wording with `US1`'s positioning contract in `plan.md`). Independently testable via Scenario C.
- **User Story 4 (`US4`, P2)**: Depends on Phase 2 (and completes full `PORTFOLIO_TRACEABILITY.md` / `README.md` sync cleanly after `US1`–`US3` UI decisions are in place). Independently testable via Scenario D + Section 5.

### Within Each User Story

1. Run **Verification-First (Red)** baseline check (`quickstart.md`).
2. Execute `index.html` section update alongside `[P]` disjoint CSS/JS/documentation tasks.
3. Run **Verification (Green)** check before advancing to the next User Story.

---

## Parallel Opportunities & Examples

### Phase 2 (Foundational)
```text
# Run concurrently after T003 completes (disjoint files: css/base.css vs index.html):
T004: Migrate headings and focus radius in css/base.css
T005: Remove EB Garamond link and wrap <main> landmark in index.html
```

### Phase 3 (User Story 1 — Hero)
```text
# Run concurrently after T006 Red check (disjoint files: index.html, css/hero.css, js/hero.js):
T007: Update <head> metadata and #hero copy in index.html
T008: Migrate Hero typography, WCAG credential contrast, 4px radii, and touch targets in css/hero.css
T009: Fix double-delay entrance bug in js/hero.js
```

### Phase 4 (User Story 2 — About)
```text
# Run concurrently after T011 Red check (disjoint files: index.html vs css/about.css):
T012: Realign #about narrative and replace .about__interests* with .about__practice* in index.html
T013: Migrate About typography, 6px media radius, WCAG contrast, and .about__practice* styles in css/about.css
```

### Phase 5 (User Story 3 — Footer)
```text
# Run concurrently after T015 Red check (disjoint files: index.html vs css/footer.css):
T016: Promote Footer headings, update 8-section Portfolio Status, and align discipline in index.html
T017: Migrate Footer typography, primary/secondary status contrast, 4px radii, and touch targets in css/footer.css
```

### Phase 6 (User Story 4 — CV Download & Traceability)
```text
# Run concurrently after T019 Red audit (disjoint files: index.html, PORTFOLIO_TRACEABILITY.md, README.md):
T020: Verify and standardize Download CV anchors in index.html
T021: Reconcile MIS-01, fix DEP-04 note, and log SPEC-01 decisions in docs/producto/PORTFOLIO_TRACEABILITY.md
T022: Synchronize positioning, tree, design system, and 8 USM sections in README.md
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete **Phase 1: Setup** (`T001`–`T002`).
2. Complete **Phase 2: Foundational** (`T003`–`T005`).
3. Complete **Phase 3: User Story 1 (`Hero` & `<head>`)** (`T006`–`T010`).
4. **STOP and VALIDATE**: Confirm Scenario A passes independently (`< 30s` evaluator scan, WCAG 2.2 AA, zero overflow, crisp reveal).

### Incremental Delivery (Full `SPEC-01`)
1. Setup + Foundational (`T001`–`T005`) -> Shadcn dark visual tokens and `<main>` shell ready.
2. Add **US1 (`Hero`)** (`T006`–`T010`) -> Validate independently (MVP).
3. Add **US2 (`About`)** (`T011`–`T014`) -> Validate independently.
4. Add **US3 (`Footer`)** (`T015`–`T018`) -> Validate independently.
5. Add **US4 (`CV Download & Traceability`)** (`T019`–`T023`) -> Validate independently.
6. Run **Phase 7 (`Polish & Cross-Cutting QA`)** (`T024`–`T026`) -> Full 5-gate constitutional sign-off ready for `SPEC-02`.

---

## Notes

- `[P]` marks strictly parallelizable tasks on disjoint files with no blocking dependency.
- `[US1]`–`[US4]` labels map directly to the four User Stories in [spec.md](spec.md).
- Zero out-of-scope work (`Engineering Profile`, `Projects`, case-study links `US-R2-05`, `og-preview.png` `MIS-03`, or clickable `Portfolio Status` items) is included.
- Commit cleanly per completed phase or logical story increment during `/speckit-implement`.
