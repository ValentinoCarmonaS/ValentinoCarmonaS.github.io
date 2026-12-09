---
description: "Atomic, dependency-ordered implementation tasks for SPEC-02 (US-R1-02, US-R1-03, US-R1-04)"
---

# Tasks: Engineering Profile, Education, and Contact Sections

**Input**: Design documents from `specs/002-profile-education-contact/`  
**Prerequisites**: [plan.md](plan.md) (required), [spec.md](spec.md) (required), [research.md](research.md), [quickstart.md](quickstart.md)  
**Source User Stories**: `US-R1-02`, `US-R1-03`, `US-R1-04` (Release R1 · Activities `A02`, `A06` · Scope: `F02` evidence foundation, Transparency `Es / No Es / Hace / No Hace`, resolution of `DEP-03`)

**Verification & TDD Strategy (Zero Extra Dependencies)**: Per `.specify/memory/constitution.md` (Principle IV, zero runtime frameworks, zero build tools, zero external test runners) and confirmed product-owner direction, no `package.json` or `tests/` directory is added to this static GitHub Pages repository. Instead:
- Each User Story (`US1`–`US4`) starts with a **Verification-First (Red)** baseline run using the deterministic PowerShell scans and browser/DevTools checks in [quickstart.md](quickstart.md) before modifying code, followed by implementation and a **Verification (Green)** pass.
- For the sole stateful frontend script (`js/contact.js` in `US3`), a dedicated **Red -> Green behavioral TDD cycle** runs against the live `#contact` DOM in browser/Playwright across the three pre-agreed public seams before `js/contact.js` is implemented: (1) clipboard copy + immediate visual/`aria-live` feedback + `~2.5s` auto-reset, (2) rapid repeated activations cleanly restarting the timer without stacking notices, and (3) clipboard-denied/unavailable direct manual-copy fallback with `0` uncaught errors.

**Organization**: Tasks are grouped by the four prioritized User Stories in [spec.md](spec.md) (`US1` P1 MVP, `US2` P1, `US3` P2, `US4` P2) so each story is self-contained (wiring its own stylesheet/script with zero empty placeholder files and zero intermediate `404`s) and independently verifiable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (disjoint files, no dependency on incomplete tasks in the same wave)
- **[Story]**: User story mapping (`[US1]`, `[US2]`, `[US3]`, `[US4]`) — used strictly in User Story phases
- Every task specifies exact repository-relative file paths

## Path Conventions

Flat dependency-free static web repository at root: `index.html`, `css/*.css`, `js/*.js`, `docs/producto/PORTFOLIO_TRACEABILITY.md`, `docs/producto/evidencia-y-reglas.md`, and `README.md`.

---

## Phase 1: Setup (Baseline Verification)

**GitHub Issue**: [#17](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/17)

**Purpose**: Verify the post-`SPEC-01` repository baseline and local HTTP serving environment before modifying any code or documentation.

- [X] T001 Verify post-`SPEC-01` static baseline (`index.html` `<main id="main-content">` landmark wrapping `#hero` and `#about`, `.nojekyll`, `css/tokens.css`, `css/base.css`, `js/scroll-reveal.js`) and confirm clean local preview via `python -m http.server 8080` with `0` console errors and `0` HTTP `404`s
- [X] T002 [P] Audit pre-`SPEC-02` documentation state across `docs/producto/PORTFOLIO_TRACEABILITY.md` (`DEP-03` `EN_ESPERA`, `2/6` `Footer` status), `docs/producto/evidencia-y-reglas.md` (`Spec Kit` absent under `Tooling & Testing`), and `README.md` (`2` checked sections)

---

## Phase 2: Foundational (Shared Architectural Guardrails)

**GitHub Issue**: [#18](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/18)

**Purpose**: Confirm shared zero-modification contracts required by all four User Stories before any User Story work begins. Because `css/tokens.css`, `css/base.css`, and `js/scroll-reveal.js` require zero edits and each story wires its own assets atomically (no empty placeholder files), this phase locks the cross-section invariants.

**CRITICAL**: No User Story implementation may begin until Phase 2 is confirmed.

- [X] T003 Confirm shared design-system and scroll-reveal invariants in `css/tokens.css`, `css/base.css`, and `js/scroll-reveal.js` per `specs/002-profile-education-contact/research.md` Section 2 (zero new color tokens; `--color-text-secondary` never placed on `--color-bg-muted` [`4.17:1`]; `--color-text-tertiary` restricted to decorative hairlines; `.reveal-up` attached only to compact blocks/cards; semantic `DM Mono` kickers without numeric prefixes across `#profile`, `#education`, and `#contact`)

**Checkpoint**: Baseline and shared architectural guardrails confirmed; User Story phases can now execute.

---

## Phase 3: User Story 1 - Engineering Profile with Domain Judgment (`US-R1-02`, Priority: P1) — MVP

**GitHub Issue**: [#19](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/19)

**Goal**: Deliver `#profile` immediately after `#about` inside `<main id="main-content">` using the two-layer **Backend Layer-Cake Bento** architecture (`Core Backend`: full-width `Backend & APIs` crown + `50/50` `Databases` & `Languages` cards; `Supporting Depth`: 3-column foundation strip for `Systems & Networking`, `Software Engineering & SDD`, `Tooling & Testing`), presenting strictly the verified curated high-signal inventory (`FR-002`, including `Spec Kit`, omitting low-signal filler), explicit non-color-only visual and textual separation between `Project Experience` and `Academic Familiarity` inside `Databases` and `Languages` (`FR-003`), one concise applied engineering judgment sentence per domain (`FR-004`), and zero skill bars, ratings, project citations, or links (`FR-005`, `FR-006`, `FR-016`, `FR-017`).

**Independent Test**: Serve `index.html` over local HTTP (`python -m http.server 8080`), open on desktop (`1280px`, `1440px`, `1920px`) and mobile (`360px`, `390px`), scan `#profile` in `< 45s`, confirm exact two-tier six-domain hierarchy and curated tags, verify dual-tier visual + textual separation (`12.19:1` solid project tags vs. `5.52:1` transparent dashed academic tags + explicit `<h5 id="...">` labels), and confirm `0` bars/meters, `0` links, and `0` horizontal overflow (`quickstart.md` Sections 2.3–2.4 & 3 Scenario A).

### Verification-First (Red) for User Story 1

> **NOTE: Run baseline checks FIRST and record current failures before creating or editing Engineering Profile files.**

- [X] T004 [US1] Run baseline Verification-First (Red) checks confirming `css/profile.css` and `#profile` are absent from `index.html` per `specs/002-profile-education-contact/quickstart.md` Sections 2.1, 2.3, and 3 (Scenario A)

### Implementation for User Story 1

- [X] T005 [P] [US1] Create `css/profile.css` implementing the Shadcn dark **Backend Layer-Cake Bento** layout (`.profile` top gradient hairline `::before`, `.profile__grain`, evolutionary header without numeric prefix + gold `.profile__rule`, Layer 01 elevated `--color-bg-raised` `6px` `.profile__card--crown` with `2px` `--color-accent` left border and `.profile__core-pair` `50/50` grid with `.profile__subtiers` side-by-side split collapsing internally at `<= 1024px`, Layer 02 recessed `--color-bg-base` `.profile__support-grid` 3-column foundation collapsing at `<= 900px`, WCAG-verified `.profile__tag--project` [`12.19:1`] / `.profile__tag--academic` [transparent + `1px dashed var(--color-text-secondary)`, `5.52:1`] / `.profile__tag--supporting` [`16.13:1`], `prefers-reduced-motion`, `min-width: 0` overflow guards, and zero raw color/radius literals)
- [X] T006 [P] [US1] Link `css/profile.css` in `<head>` (after `css/about.css` and before `css/footer.css`) and insert `<section class="profile" id="profile" aria-labelledby="profile-heading">` immediately after `#about` inside `<main id="main-content">` in `index.html` containing all six domains with `role="group"` on `.profile__tier` wrappers, exact curated verified technology tags (`FR-002` including `Spec Kit`, omitting `HTTP/HTTPS`, `Postman`, `Codecov`, `Cucumber`, `Lean Inception`), zero redundant `Core Backend` meta label inside the Crown Card, the six canonical one-sentence applied engineering judgment statements (`FR-004`), `<h2..h5>` + `aria-labelledby` `Project Experience` / `Academic Familiarity` sub-lists in `Databases` and `Languages`, compact `.reveal-up` cards, and zero bars, ratings, project citations, or `<a>` links

### Verification (Green) for User Story 1

- [X] T007 [US1] Run Verification (Green) checks against `index.html` and `css/profile.css` per `specs/002-profile-education-contact/quickstart.md` Sections 2.3, 2.4, and 3 (Scenario A), verifying exact curated inventory, `0` filler/links/bars/project names, non-color-only tier contrast (`>= 5.52:1`), mobile `.reveal-up` visibility, and zero horizontal overflow (`360px`–`1920px`)

**Checkpoint**: User Story 1 (MVP) is complete and independently verified.

---

## Phase 4: User Story 2 - Education with Academic and Language Transparency (`US-R1-03`, Priority: P1)

**GitHub Issue**: [#20](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/20)

**Goal**: Deliver `#education` immediately after `#profile` inside `<main id="main-content">` using an asymmetric `60fr / 40fr` two-column layout presenting `Computer Engineering` at `FIUBA / UBA` (`Faculty of Engineering, University of Buenos Aires`) with explicit in-progress status (`2022 – Present · In progress`), a concise synthesis of the five core engineering foundations without an exhaustive course list or LeetCode metrics, and a factual `Languages` panel (`Spanish (Native)` + observable `English` usage with zero CEFR claims) (`FR-007`, `FR-008`, `FR-009`, `FR-013`, `FR-016`, `FR-017`).

**Independent Test**: Navigate to `#education` on desktop (`1280px`, `1440px`, `1920px`) and mobile (`360px`, `390px`), verify `Computer Engineering`, `FIUBA / UBA`, `2022 – Present · In progress`, concise 5-area foundations synthesis (`0` course list, `0` LeetCode metrics), `Spanish (Native)`, and factual `English` usage (`0` CEFR/exam/graduation/corporate claims), confirming `>= 5.52:1` contrast and zero overflow (`quickstart.md` Section 3 Scenario B).

### Verification-First (Red) for User Story 2

> **NOTE: Run baseline checks FIRST and record current failures before creating or editing Education files.**

- [X] T008 [US2] Run baseline Verification-First (Red) checks confirming `css/education.css` and `#education` are absent from `index.html` per `specs/002-profile-education-contact/quickstart.md` Sections 2.1 and 3 (Scenario B)

### Implementation for User Story 2

- [X] T009 [P] [US2] Create `css/education.css` implementing the Shadcn dark asymmetric `60fr / 40fr` two-column layout (`.education` top gradient hairline `::before`, `.education__grain`, evolutionary header without numeric prefix + gold `.education__rule`, elevated `--color-bg-raised` `6px` `.education__panel--academic` and `.education__panel--languages` cards with `padding: clamp(var(--space-6), 3vw, var(--space-8))`, `.education__status` accent badge [`6.16:1` alpha-composited on raised], `.education__foundations` tags [`12.19:1`], `.education__lang-list` hairline divider and factual usage list with CSS `::before` `—` mono marker [`>= 5.52:1`], responsive single-column collapse at `<= 900px` / `<= 680px`, `prefers-reduced-motion`, and zero raw color/radius literals)
- [X] T010 [US2] Link `css/education.css` in `<head>` (after `css/profile.css` and before `css/footer.css`) and insert `<section class="education" id="education" aria-labelledby="education-heading">` immediately after `#profile` inside `<main id="main-content">` in `index.html` with `Computer Engineering` (`FIUBA / UBA`, `Faculty of Engineering, University of Buenos Aires`, `2022 – Present · In progress`), concise synthesis + 5 foundation areas (`Software Design`, `Algorithms & Data Structures (ADTs)`, `Databases`, `Systems`, `Software Engineering`), `Spanish (Native)`, strictly factual observable `English` usage (`0` CEFR/exam/graduation/corporate/LeetCode claims), valid `<h2..h4>` hierarchy, and compact `.reveal-up` panels (depends on T006)

### Verification (Green) for User Story 2

- [X] T011 [US2] Run Verification (Green) checks against `index.html` and `css/education.css` per `specs/002-profile-education-contact/quickstart.md` Sections 2.2, 2.4, and 3 (Scenario B), verifying academic and language transparency, zero prohibited claims, WCAG 2.2 AA contrast (`>= 5.52:1`), mobile `.reveal-up` visibility, and zero horizontal overflow (`360px`–`1920px`)

**Checkpoint**: User Stories 1 and 2 are both complete and independently verified.

---

## Phase 5: User Story 3 - Contact with Differential Value and Static Operability (`US-R1-04` / `DEP-03`, Priority: P2)

**GitHub Issue**: [#21](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/21)

**Goal**: Deliver `#contact` immediately after `#education` and directly before `</main>` + `#footer` using an asymmetric `58fr / 42fr` layout presenting concrete differential value (`<dl>` covering Early Career availability, target roles, Buenos Aires `UTC-3` remote/hybrid/onsite modality, preferred channel Email vs. LinkedIn, and 24–48 business-hour response expectation) alongside native static controls (plainly displayed `valencarmoon@gmail.com`, one-click `Copy email` with immediate visible + `aria-live="polite"` confirmation, `~2.5s` clean timer reset on single and rapid activations, and direct manual-copy fallback without deprecated `document.execCommand`, plus `Send Email` `mailto:` and `LinkedIn` links), strictly excluding personal phone number, contact forms, GitHub, and `Download CV` (`FR-010`, `FR-011`, `FR-012`, `FR-013`, `FR-016`, `FR-017`).

**Independent Test**: Navigate to `#contact` on desktop and mobile, confirm `< 20s` scannability of all 4 logistics rows, verify `0` `<form>`/phone/GitHub/CV controls inside `#contact`, and test all three `js/contact.js` public seams (`copied + ~2.5s auto-reset`, `rapid repeated clicks timer restart`, and `clipboard-denied direct manual fallback with 0 errors`) via mouse and keyboard (`quickstart.md` Section 3 Scenarios C & D).

### Verification-First (Red) for User Story 3 (Markup & Layout)

> **NOTE: Run baseline checks FIRST and record current failures before creating or editing Contact files.**

- [X] T012 [US3] Run baseline Verification-First (Red) checks confirming `css/contact.css`, `js/contact.js`, and `#contact` are absent from `index.html` per `specs/002-profile-education-contact/quickstart.md` Sections 2.1 and 3 (Scenario C)

### Implementation of Static Markup & Styles for User Story 3

- [X] T013 [P] [US3] Create `css/contact.css` implementing the Shadcn dark asymmetric `58fr / 42fr` layout (`.contact` top gradient hairline `::before`, `.contact__grain`, evolutionary header without numeric prefix + gold `.contact__rule`, `.contact__availability` gold dot + mono badge, `.contact__details` `<dl>` rows separated by `--color-bg-muted` hairlines, elevated `--color-bg-raised` `6px` `.contact__panel`, `.contact__email-box` inset box with `overflow-wrap: anywhere`, `.contact__copy-btn` with `>= 44px` hit target, WCAG 1.4.11 `>= 5.76:1` default border, explicit `hover`/`focus-visible`/`active` + `[data-copy-state="copied"]` [`--color-accent` / `--color-accent-dim`] and `[data-copy-state="fallback"]` states, non-shifting `.contact__copy-status` slot, `.contact__action--primary`/`--secondary` `>= 44px` buttons, responsive breakpoints `<= 900px`/`<= 680px`/`<= 480px`, `prefers-reduced-motion`, and zero raw color/radius literals)
- [X] T014 [US3] Link `css/contact.css` in `<head>` (after `css/education.css` and before `css/footer.css`) and insert `<section class="contact" id="contact" aria-labelledby="contact-heading">` immediately after `#education` and directly before `</main>` in `index.html` with the `<dl>` logistics brief (`FR-010`), visible `valencarmoon@gmail.com` (`#contact-email-value` with zero prohibited `aria-labelledby`), progressively enhanced `#contact-copy-btn` (`type="button"`, `data-email="valencarmoon@gmail.com"`, `data-copy-state="idle"`, `aria-describedby="contact-copy-status"`, `hidden` by default until `js/contact.js` initializes), persistent `#contact-copy-status` (`role="status"`, `aria-live="polite"`, `aria-atomic="true"`), direct `mailto:valencarmoon@gmail.com` (`Send Email`) and `https://www.linkedin.com/in/valentinocarmona` (`LinkedIn`) links, compact `.reveal-up` columns, and zero forms, phone numbers, GitHub links, or `Download CV` buttons (depends on T010)

### TDD Behavioral Cycle (Red -> Green) for `js/contact.js` (Pre-Agreed Public Seams)

> **NOTE: Verify all three public seams FAIL (Red) against the live `#contact` DOM in `index.html` BEFORE creating `js/contact.js`.**

- [X] T015 [US3] Run Red-First browser/Playwright behavioral assertions against `#contact-copy-btn` and `#contact-copy-status` in `index.html` confirming `#contact-copy-btn` stays `hidden`/unwired without `js/contact.js` (zero dead buttons when JS is disabled) and all three public seams fail before implementation: (1) visible button + clipboard write + `Email copied` + `aria-live` confirmation + `~2.5s` auto-reset, (2) rapid repeated activations restarting the timer cleanly without leaked timers or stacked notices, and (3) clipboard-denied/unavailable persistent manual-copy fallback with `0` uncaught errors per `specs/002-profile-education-contact/quickstart.md` Section 3 (Scenario D) (depends on T014)
- [X] T016 [US3] Create `js/contact.js` (zero-dependency `"use strict"` IIFE) implementing progressive quick-copy behavior on `#contact-copy-btn` (revealing `button.hidden = false` on init, `navigator.clipboard.writeText`, monotonic `copySeq` guard, `COPY_RESET_MS = 2500` on `copied` only, `clearResetTimer()` called inside async callbacks and reset plus cancelled `announceRafId` for clean `aria-live="polite"` re-announcements on rapid clicks, and persistent direct manual-copy fallback selecting `#contact-email-value` via guarded `Range`/`Selection` on missing API / insecure context / rejected promise with zero auto-timeout, zero `document.execCommand`, and zero unhandled rejections) and wire `<script src="js/contact.js"></script>` after `js/scroll-reveal.js` at the end of `<body>` in `index.html` (depends on T015)

### Verification (Green) for User Story 3

- [X] T017 [US3] Run Verification (Green) checks against `index.html`, `css/contact.css`, and `js/contact.js` per `specs/002-profile-education-contact/quickstart.md` Sections 2.2, 2.4, 2.5, and 3 (Scenarios C & D), confirming all 3 `js/contact.js` seams pass via mouse and keyboard (`Enter`/`Space`), `0` `execCommand` matches, `0` console/promise errors, `0` excluded controls inside `#contact`, `>= 44px` hit targets, WCAG 2.2 AA contrast, and zero horizontal overflow (`360px`–`1920px`)

**Checkpoint**: User Stories 1, 2, and 3 are complete and independently verified (`#hero` -> `#about` -> `#profile` -> `#education` -> `#contact` live in exact USM order).

---

## Phase 6: User Story 4 - Synchronized Portfolio Status and Traceability Continuity (Priority: P2)

**GitHub Issue**: [#22](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/22)

**Goal**: Synchronize `#footer`'s read-only `Portfolio Status` map to the exact Release R1 end state (`5` `Currently Available`, `3` `In Development`, `0` links) and synchronize `docs/producto/PORTFOLIO_TRACEABILITY.md`, `docs/producto/evidencia-y-reglas.md`, and `README.md` so live site, verified master inventory, and traceability records match 1:1 (`FR-014`, `FR-015`, `SC-006`).

**Independent Test**: Inspect `#footer` `.footer__status-map` (`5` available, `3` in development, `0` `<a>` tags) and audit `docs/producto/PORTFOLIO_TRACEABILITY.md`, `docs/producto/evidencia-y-reglas.md`, and `README.md` line-by-line against the live site (`quickstart.md` Sections 3 Scenario E & 5).

### Verification-First (Red) for User Story 4

> **NOTE: Audit live `#footer` and all three documentation files FIRST to confirm current Release R1 drift before updating them.**

- [X] T018 [US4] Audit `#footer` `.footer__status-map` in `index.html` against `docs/producto/PORTFOLIO_TRACEABILITY.md`, `docs/producto/evidencia-y-reglas.md`, and `README.md` per `specs/002-profile-education-contact/quickstart.md` Sections 3 (Scenario E) and 5, recording current `2/6` status count, open `DEP-03`, missing `Spec Kit`, and outdated `README.md` entries

### Implementation for User Story 4

- [X] T019 [US4] Update `.footer__status-map` inside `#footer` in `index.html` to show exactly 5 non-interactive read-only `<li>` items under `Currently Available` (`Hero`, `About / Engineering Identity`, `Engineering Profile`, `Education`, `Contact`) and 3 non-interactive read-only `<li>` items under `In Development` (`Projects`, `Engineering Practices`, `Algorithms & Data Structures`) with `0` `<a>` links (depends on T017)
- [ ] T020 [P] [US4] Update `docs/producto/PORTFOLIO_TRACEABILITY.md` (neutral professional Spanish): update header `Scope actual` (`HERO (Section 01) · ABOUT (Section 02) · ENGINEERING PROFILE (Section 03) · EDUCATION (Section 07) · CONTACT (Section 08) · FOOTER`) and date (`2026-12-08`), mark `DEP-03 -- CONTACT` as `RESUELTO` (documenting differential value, native static controls, and exclusion of Formspree/forms/phone/duplicate GitHub & CV), add Section 3 design decision tables for `ENGINEERING PROFILE`, `EDUCATION`, and `CONTACT`, update `FOOTER` table (`5` available / `3` in development), and document the deferred extended technical view (`Documentation UI with Persistent Sidebar Navigation`, Release 3 / `SPEC-08`)
- [ ] T021 [P] [US4] Add `Spec Kit` under `Tooling & Testing` (`Experiencia práctica`) and update header `- **Fecha:**` to `08/12/2026` in `docs/producto/evidencia-y-reglas.md` while preserving all remaining rows and master verified inventory items untouched
- [ ] T022 [P] [US4] Update `README.md` directory tree to include `css/profile.css`, `css/education.css`, `css/contact.css`, and `js/contact.js`, and check all 5 active Release R1 sections (`Hero`, `About / Engineering Identity`, `Engineering Profile`, `Education`, `Contact`) in the `Sections (in progress)` checklist

### Verification (Green) for User Story 4

- [ ] T023 [US4] Re-run Scenario E (`5` available, `3` in development, `0` links in `.footer__status-map`) and Section 5 documentation sync audit across `index.html`, `docs/producto/PORTFOLIO_TRACEABILITY.md`, `docs/producto/evidencia-y-reglas.md`, and `README.md` per `specs/002-profile-education-contact/quickstart.md`

**Checkpoint**: All four User Stories (`US1`–`US4`) are complete and independently verified.

---

## Phase 7: Polish & Cross-Cutting Quality Gates

**GitHub Issue**: [#23](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/23)

**Purpose**: Run final cross-story automated scans, full multi-viewport browser/WCAG 2.2 AA QA, and all five mandatory constitutional Definition of Done gates across the entire Release R1 portfolio before closing `SPEC-02`.

- [ ] T024 Run all automated static PowerShell verification commands (new file presence, editorial truthfulness & anti-hype scan, curated `#profile` inventory & filler exclusion scan, centralized token scan, zero `execCommand` scan) from `specs/002-profile-education-contact/quickstart.md` Sections 2.1–2.5 across `index.html`, `css/*.css`, and `js/contact.js`
- [ ] T025 Execute full browser/Playwright end-to-end QA over local HTTP (`python -m http.server 8080`) verifying exact `<main>` section sequence (`hero`, `about`, `profile`, `education`, `contact`), zero horizontal overflow across all 8 viewports (`360px`, `390px`, `680px`, `768px`, `900px`, `1280px`, `1440px`, `1920px`), descending heading outline (`h1`->`h5`, zero skipped levels), mobile `.reveal-up` visibility, full keyboard traversal (`Tab`/`Shift+Tab`/`Enter`/`Space` + `:focus-visible`), `prefers-reduced-motion: reduce`, computed WCAG 2.2 AA contrast (`>= 4.5:1` text, `>= 3:1` interactive boundaries), `>= 44px` hit targets in `#contact`, all 3 `js/contact.js` clipboard/fallback states, Shadcn `Geist`/`DM Mono` + `6px`/`4px` conformance, `0` `404`s, and `0` console errors per `specs/002-profile-education-contact/quickstart.md` Sections 3–4
- [ ] T026 Complete final editorial truthfulness, authorship integrity, and 5-gate constitutional sign-off across `index.html`, `css/profile.css`, `css/education.css`, `css/contact.css`, `js/contact.js`, `docs/producto/PORTFOLIO_TRACEABILITY.md`, `docs/producto/evidencia-y-reglas.md`, and `README.md` against `.specify/memory/constitution.md` v1.0.0 and `.agents/skills/shadcn/SKILL.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately (`T001`, `T002` in parallel).
- **Phase 2 (Foundational)**: Depends on Phase 1 (`T003`) — **BLOCKS** all User Story phases (`US1`–`US4`).
- **Phase 3 (`US1` P1 MVP)** -> **Phase 4 (`US2` P1)** -> **Phase 5 (`US3` P2)** -> **Phase 6 (`US4` P2)**: All depend on Phase 2 completion. Because `US1`, `US2`, `US3`, and `US4` all insert/update sections inside `index.html` in exact USM order, `index.html` edits execute sequentially (`T006` -> `T010` -> `T014` -> `T016` -> `T019`), while each story's disjoint CSS and documentation files execute in parallel (`[P]`).
- **Phase 7 (Polish & Cross-Cutting QA)**: Depends on Phases 3–6 completion (`T024` -> `T025` -> `T026`).

### User Story Dependencies

- **User Story 1 (`US1`, P1 — MVP)**: Depends only on Phase 2. Independently testable via Scenario A.
- **User Story 2 (`US2`, P1)**: Depends on Phase 2 (and `T006` for clean sequential `index.html` insertion order right after `#profile`). Independently testable via Scenario B.
- **User Story 3 (`US3`, P2)**: Depends on Phase 2 (and `T010` for clean sequential `index.html` insertion right after `#education`). Independently testable via Scenarios C & D.
- **User Story 4 (`US4`, P2)**: Depends on Phases 3–5 being finalized so `#footer` `Portfolio Status` and repository documentation accurately match all five live sections. Independently testable via Scenario E + Section 5.

### Within Each User Story

1. Run **Verification-First (Red)** baseline check (`quickstart.md`).
2. Execute disjoint CSS / documentation `[P]` tasks alongside the story's `index.html` section update.
3. In `US3`, execute the dedicated **Red-First** behavioral assertions (`T015`) against the live `#contact` DOM before implementing `js/contact.js` (`T016`).
4. Run **Verification (Green)** check before moving to the next User Story.

---

## Parallel Opportunities & Examples

### Phase 1 (Setup)
```text
# Run concurrently (read-only baseline verification across disjoint artifacts):
T001: Verify post-SPEC-01 static baseline & local HTTP preview
T002: Audit pre-SPEC-02 documentation state in docs/producto/ and README.md
```

### Phase 3 (User Story 1 — Engineering Profile)
```text
# Run concurrently after T004 Red check (disjoint files: css/profile.css vs index.html):
T005: Create css/profile.css (Backend Layer-Cake Bento & non-color-only tags)
T006: Link css/profile.css and insert #profile section in index.html
```

### Phase 4 (User Story 2 — Education)
```text
# Run concurrently after T008 Red check and T006 completion (disjoint files: css/education.css vs index.html):
T009: Create css/education.css (asymmetric 60/40 academic & languages panels)
T010: Link css/education.css and insert #education section in index.html
```

### Phase 5 (User Story 3 — Contact)
```text
# Run concurrently after T012 Red check and T010 completion (disjoint files: css/contact.css vs index.html):
T013: Create css/contact.css (asymmetric 58/42 brief & outreach panel)
T014: Link css/contact.css and insert #contact static markup in index.html
# Then run sequentially: T015 (Red behavioral tests) -> T016 (js/contact.js + script tag) -> T017 (Green verification)
```

### Phase 6 (User Story 4 — Footer & Traceability Sync)
```text
# Run concurrently after T018 Red audit and T017 completion (4 completely disjoint files):
T019: Update #footer Portfolio Status (5 available / 3 in development) in index.html
T020: Resolve DEP-03, log SPEC-02 decisions & deferred Documentation UI in docs/producto/PORTFOLIO_TRACEABILITY.md
T021: Add Spec Kit under Tooling & Testing in docs/producto/evidencia-y-reglas.md
T022: Update structure tree and 5 active sections in README.md
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete **Phase 1: Setup** (`T001`–`T002`).
2. Complete **Phase 2: Foundational** (`T003`).
3. Complete **Phase 3: User Story 1 (`Engineering Profile`)** (`T004`–`T007`).
4. **STOP and VALIDATE**: Confirm Scenario A passes independently (`< 45s` stack scan, dual-tier `Project Experience` vs. `Academic Familiarity` separation, WCAG 2.2 AA, zero overflow).

### Incremental Delivery (Full `SPEC-02` / Release R1 Closure)
1. Setup + Foundational (`T001`–`T003`) -> Baseline verified, zero-token and scroll-reveal guardrails locked.
2. Add **US1 (`Engineering Profile`)** (`T004`–`T007`) -> Validate independently (MVP).
3. Add **US2 (`Education`)** (`T008`–`T011`) -> Validate independently.
4. Add **US3 (`Contact` + TDD `js/contact.js`)** (`T012`–`T017`) -> Validate independently across all 3 clipboard/fallback seams.
5. Add **US4 (`Footer` + Documentation Sync)** (`T018`–`T023`) -> Validate independently.
6. Run **Phase 7 (`Polish & Cross-Cutting QA`)** (`T024`–`T026`) -> Full 5-gate constitutional sign-off closing Release R1 and unlocking `SPEC-03` (Release R2).

---

## Notes

- `[P]` marks strictly parallelizable tasks on disjoint files with no dependency on incomplete tasks in the same wave.
- `[US1]`–`[US4]` labels map directly to the four User Stories in [spec.md](spec.md).
- Zero out-of-scope work (`Projects`, `Engineering Practices`, `Algorithms & Data Structures`, `Global Nav`, deferred `Documentation UI with Persistent Sidebar Navigation`, project links inside `#profile` [`US-R3-07`], contact forms, phone numbers, skill bars, CEFR levels, or `og-preview.png`) is included.
- Commit cleanly per completed phase or logical story increment during `/speckit-implement`.
