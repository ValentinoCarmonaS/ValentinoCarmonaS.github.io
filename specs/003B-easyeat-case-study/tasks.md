---
description: "Atomic, dependency-ordered implementation tasks for SPEC-03B (US-R2-06 — EasyEat Deep Case Study)"
---

# Tasks: EasyEat Deep Case Study (`SPEC-03B`)

**Input**: Design documents from `specs/003B-easyeat-case-study/`  
**Prerequisites**: [plan.md](plan.md) (required), [spec.md](spec.md) (required), [research.md](research.md), [quickstart.md](quickstart.md)  
**Source User Story**: `US-R2-06` (Release R2 · Sprint 002 · Activities `A03`, `A04` · Flagship Case Study #1 · Scope: `F01`, `F02`, `F03`, `F04`, `F05`, `F06`)

**Verification & TDD Strategy (Red -> Green, Zero Extra Dependencies)**: Per `.specify/memory/constitution.md` `v1.2.0` (Principle IV: zero runtime frameworks, zero build tools, zero external test runners) and confirmed product-owner direction during `/grill-me`, this static GitHub Pages repository preserves the exact `SPEC-02`/`SPEC-03` verification model — zero `package.json` and zero `tests/` directory are introduced. Instead:
- Every User Story phase (`US1`–`US4`) executes a strict **Verification-First (Red) -> Implementation -> Verification (Green)** cycle using the deterministic static assertions and browser/DevTools checks in [quickstart.md](quickstart.md), confirming failing assertions (**Red**) before editing source files and confirming passing assertions (**Green**) after implementation.
- For the sole stateful frontend script (`src/js/case-study-copy.js` in `US3`, conditioned on Gate 2 Outcome A), a dedicated **Red -> Green behavioral TDD cycle** runs against the live `#overview` `.cs-demo-access` DOM in browser/DevTools across its three public seams before `src/js/case-study-copy.js` is implemented: (1) progressive button reveal + clipboard copy + immediate visual/`aria-live="polite"` feedback + `~2.5s` auto-reset, (2) rapid repeated activations across the same or different credential buttons cleanly restarting timers / monotonic sequence guard without colliding notices, and (3) clipboard-denied/unavailable fallback selecting the sibling `<code>` value + persistent manual-copy guidance with `0` uncaught errors and zero `document.execCommand`.

**Blocking Prerequisite (`SPEC-03`)**: Implementing `SPEC-03B` is strictly blocked until `003-projects-case-studies` (`SPEC-03`) merges `src/index.html#projects`, `src/css/projects.css`, `src/css/case-study.css`, and `src/projects/_template.html` into the target integration branch (`dev/sprint/002`), verified explicitly in `T001` (Gate 1).

**Organization**: Tasks are grouped by the four prioritized User Stories in [spec.md](spec.md) (`US1` P1 MVP, `US2` P1, `US3` P1, `US4` P2) in exact spec priority order.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (disjoint files, no dependency on incomplete tasks in the same wave)
- **[Story]**: User story mapping (`[US1]`, `[US2]`, `[US3]`, `[US4]`) — used strictly in User Story phases
- Every task specifies exact repository-relative file paths

## Path Conventions

Dependency-free static website isolated under `src/` per `.specify/memory/constitution.md` `v1.2.0`: `src/projects/easyeat.html`, `src/css/case-study.css`, `src/js/case-study-copy.js` *(conditional on Gate 2 Outcome A)*, `src/index.html`, `docs/producto/PORTFOLIO_TRACEABILITY.md`, and `README.md`.

---

## Phase 1: Setup (Blocking Prerequisite & Baseline Verification)

**GitHub Issue**: [#38](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/38)

**Purpose**: Verify the mandatory `SPEC-03` prerequisite closure (Gate 1), local static preview environment, and pre-`SPEC-03B` repository baseline before modifying any code or documentation.

- [ ] T001 **Mandatory Prerequisite Gate 1 (`SPEC-03`)** — Verify `003-projects-case-studies` foundation artifacts exist on the working branch (`src/index.html` containing `<section class="projects" id="projects">` with 9 cards and EasyEat featured #1 plus `#footer` at `6/2`, `src/css/projects.css`, `src/css/case-study.css`, and `src/projects/_template.html`) and confirm clean local HTTP preview via `python3 -m http.server 8000 --bind 127.0.0.1 --directory src` with `0` console errors and `0` HTTP `404`s per `specs/003B-easyeat-case-study/quickstart.md` Sections 1.1 and 1.3 *(BLOCKS Phase 2)*
- [ ] T002 Audit pre-`SPEC-03B` baseline across `src/index.html` (`9/9` `.project-card--unpublished` cards in `#projects`, `#footer` at `6/2`, untouched `#about` and `#profile`), `docs/producto/PORTFOLIO_TRACEABILITY.md` (`0/9` published case studies, absent `SPEC-03B` EasyEat decision table), and `README.md` (absent `src/projects/easyeat.html` and `src/js/case-study-copy.js` entries) (depends on T001)

---

## Phase 2: Foundational (Published Case-Study Shell & Shared Stylesheet Primitives)

**GitHub Issue**: [#39](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/39)

**Purpose**: Lock cross-story visual/WCAG guardrails, extend `src/css/case-study.css` with reusable token-driven inline SVG and conditional demo-credentials primitives, and scaffold the published `src/projects/easyeat.html` page shell derived from `src/projects/_template.html` so each User Story (`US1`–`US3`) populates and verifies its semantic blocks cleanly with zero intermediate `404`s.

**CRITICAL**: No User Story implementation may begin until Phase 2 is complete.

- [ ] T003 Confirm shared Shadcn Dark Developer-First, WCAG 2.2 AA contrast, and untouched-module guardrails across `src/css/tokens.css`, `src/css/base.css`, `src/css/projects.css`, `src/js/contact.js`, and `src/projects/_template.html` per `specs/003B-easyeat-case-study/research.md` Section 3 (zero new tokens; `--color-text-secondary` NEVER placed on `--color-bg-muted` [`4.17:1` FAIL] — especially in `<thead>` or muted SVG nodes; `--color-text-tertiary` restricted to static decorative hairlines only; interactive default borders and SVG directional arrows `>= 5.52:1`) (depends on T001)
- [ ] T004 [P] Extend `src/css/case-study.css` with 100% token-driven (`var(--...)`) reusable primitives for inline semantic SVG diagrams (`.cs-diagram__frame` local horizontal scroll, `.cs-diagram__svg` with `min-width: 34rem`, `.cs-svg-layer`, `.cs-svg-node`, `.cs-svg-node--accent`, `.cs-svg-node--muted`, `.cs-svg-kicker`, `.cs-svg-title`, `.cs-svg-sub`, `.cs-svg-sub--light`, `.cs-svg-edge`, `.cs-svg-edge--accent` — consuming `var(--text-xs)`, `var(--text-sm)`, `var(--weight-*)`, `var(--tracking-wide)`, `var(--rule-width)`, and `calc(var(--rule-width) * 1.5)` exclusively), the 5-column spec-indexed ownership table extension (`.cs-ownership-table--specs` with `min-width: 44rem` and monospace `.cs-ownership-spec-range` cell styling), and conditional demo access / quick-copy controls (`.cs-demo-access`, `.cs-demo-access__notice`, `.cs-cred-grid` collapsing `2 -> 1` at `<= 680px`, `.cs-cred-card`, `.cs-cred-card--sandbox`, `.cs-cred-sandbox-badge`, `.cs-cred-value`, `.cs-copy-btn` with `[hidden]`, `:hover`, `:focus-visible`, `:active`, `[data-copy-state="copied"]`, `[data-copy-state="fallback"]`, `>= 44x44px` mobile/coarse targets, `.cs-copy-status`, and `@media (prefers-reduced-motion: reduce)` rule) with zero hardcoded hex/rgb/hsl colors, raw pixel font-sizes/radii/borders, raw numeric font-weights/letter-spacing, raw font families, or drop shadows (depends on T003)
- [ ] T005 [P] Scaffold published page shell `src/projects/easyeat.html` derived from `src/projects/_template.html`: remove `<meta name="robots" content="noindex, nofollow" />`, `.cs-blueprint-banner`, `#template-action-notes`, Ownership Matrix Variant B (`.cs-solo-ownership`), Testing Sub-block 7C (`.cs-debug-steps`), and all blueprint badges/authoring comments; configure EasyEat `<title>EasyEat Case Study · Valentino Carmona</title>`, factual `<meta name="description">`, `<link rel="canonical" href="https://valentinocarmonas.github.io/projects/easyeat.html" />`, and text-only Open Graph tags (`og:title`, `og:description`, `og:type="article"`, `og:url="https://valentinocarmonas.github.io/projects/easyeat.html"`, explicitly omitting `og:image` and `twitter:image` per `SPEC-10`); load `../css/tokens.css`, `../css/base.css`, and `../css/case-study.css` (adding zero `<script>` tag yet); wire `.skip-link`, top return link (`../index.html#projects`), `.cs-hero` (`Flagship` + `Team · 6` badges, `<h1>EasyEat</h1>`, concise factual abstract, verified 12-item technology stack, and `.cs-actions` containing mandatory `GitHub Repository ↗` pointing to `https://github.com/ValentinoCarmonaS/G12---GDSI` with zero `Video Walkthrough`), single-DOM sticky/collapsible `<nav class="cs-toc" aria-label="Case study sections">` listing all 8 canonical anchors (`#overview` through `#lessons`), empty semantic `<section class="cs-section">` containers for Blocks 1–8 (`#overview`, `#problem`, `#architecture`, `#ownership`, `#deep-dive`, `#ai-sdd`, `#testing-debugging`, `#lessons`), and compact closing `<footer class="cs-footer">` (`../index.html#projects`, `../index.html#contact`, concise identity and GitHub/LinkedIn/Email links, omitting Home's `Portfolio Status` map) (depends on T003)

**Checkpoint**: Shared stylesheet primitives (`src/css/case-study.css`) and the published `src/projects/easyeat.html` page shell are in place with zero `404`s; User Story phases (`US1`–`US4`) can now execute sequentially in priority order.

---

## Phase 3: User Story 1 - Audit Leadership and Authorship Boundaries in a 6-Person Team (`US-R2-06 CA-01`, Priority: P1) — MVP

**GitHub Issue**: [#40](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/40)

**Goal**: Populate Block 4 (`#ownership`) in `src/projects/easyeat.html` with EasyEat's 9-row team-project `Ownership Matrix` (`F04`) cleanly partitioning all 28 merged specifications (`001`–`028`) across Valentino's Scrum/SDD technical leadership (`Led`), end-to-end 28-spec authorship (`Authored`), collaborative/personal subsystem implementations (`Collaborated on` / `Implemented`), and the 10 teammate-implemented specifications (`004`, `007`, `009`, `010`, `012`, `015`, `016`, `020`, `021`, `022`) explicitly demarcated as `Excluded · Team-owned`, with zero teammates' personal names/handles and zero references to unmerged branch `029` (`FR-009`, `FR-010`, `FR-016`, `FR-017`).

**Independent Test**: Open `http://127.0.0.1:8000/projects/easyeat.html#ownership` on desktop (`1280px`) and mobile (`320px`, `375px`), verify `< 60s` separation of Valentino's leadership, 28-spec authorship, and 18 implemented/co-implemented specs from the 10 explicitly excluded teammate-implemented specs (`004`, `007`, `009`, `010`, `012`, `015`, `016`, `020`, `021`, `022`), confirm `0` teammate personal names/handles and `0` branch `029` mentions, verify non-color-only verb/exclusion badges (`>= 5.22:1`) and `--color-text-primary` on `--color-bg-muted` `<thead>` (`12.19:1`), and confirm `.table-scroll` scrolls locally with `scrollWidth <= clientWidth` (`quickstart.md` Sections 2.3 & 3 Scenario B).

### Verification-First (Red) for User Story 1

> **NOTE: Run baseline checks FIRST and record current failures (Red) before populating `#ownership` in `src/projects/easyeat.html`.**

- [ ] T006 [US1] Run baseline Verification-First (Red) checks against `src/projects/easyeat.html` (`#ownership`) per `specs/003B-easyeat-case-study/quickstart.md` Sections 2.3 and 3 (Scenario B), confirming `#ownership` currently lacks the `.table-scroll` `<table class="cs-ownership-table">`, the 9 subsystem rows covering `001`–`028`, and the explicit `Excluded · Team-owned` demarcation

### Implementation for User Story 1

- [ ] T007 [US1] Populate Block 4 (`<section class="cs-section" id="ownership" aria-labelledby="ownership-heading">`) in `src/projects/easyeat.html` with a 1-sentence SDD transparency note directly above the table (clarifying that `Implemented` denotes specs assigned to, executed, verified, and PR-delivered by Valentino under human-in-the-loop SDD, aligning Block 4 with Excerpt 1 in Block 5, while Row 9 denotes teammate-executed specs) followed by the Variant A `.table-scroll` `<table class="cs-ownership-table cs-ownership-table--specs">` (`<caption>`, `<thead>` in `--color-text-primary` on `--color-bg-muted` `12.19:1`, columns `Scope / Subsystem`, `Spec Range`, `Attribution Verb`, `Individual Responsibility`, `Team Deliverables / Explicit Exclusions`) containing all 9 verified subsystem rows from `specs/003B-easyeat-case-study/plan.md` Section 1.4 partitioning all 28 merged specs (`001`–`028`: `Led` Scrum/SDD across 9 sprints & `constitution.md` `v2.1.1`; `Authored` all 28 specs `001`–`028`; `Collaborated on` `001`/`002`; `Implemented` `003`/`008`/`011`, `005`/`006`/`013`/`019`, `014`/`018`, `017`/`023`/`028`, `024`–`027`; and Row 9 `Excluded · Team-owned` explicitly listing `004`, `007`, `009`, `010`, `012`, `015`, `016`, `020`, `021`, `022`), omitting all teammates' personal names/handles and excluding unmerged branch `029` (depends on T006)

### Verification (Green) for User Story 1

- [ ] T008 [US1] Run Verification (Green) checks against `src/projects/easyeat.html` (`#ownership`) per `specs/003B-easyeat-case-study/quickstart.md` Sections 2.3 and 3 (Scenario B), confirming exact 28-spec partition (`18` personal/collaborative + `10` excluded, `0` gaps, `0` overlaps), `0` teammate names/handles, `0` branch `029` mentions, non-color-only verb/exclusion contrast (`>= 5.22:1`), `< 60s` scannability (`SC-001`), and local `.table-scroll` containment with `scrollWidth <= clientWidth` across `320px`–`1920px` (depends on T007)

**Checkpoint**: User Story 1 (MVP — `F04` Ownership Matrix) is complete and independently verified.

---

## Phase 4: User Story 2 - Verify Team-Scale AI/SDD Process, Real Architecture Decisions, and Testing/CI Evidence (`US-R2-06 CA-02`, Priority: P1)

**GitHub Issue**: [#41](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/41)

**Goal**: Deliver EasyEat's core engineering substance across Blocks 2, 3, 5, 6, and 7 in `src/projects/easyeat.html`: real domain/coordination constraints (`#problem`), multi-tenant & 4-role architecture + **Diagram 1** inline semantic `<svg>` (`#architecture`), 3 `Why / Decision / Trade-off / Result` engineering records + **Excerpt 1** (`WebhookSignatureValidator.java` framed honestly as the SDD-specified and human-audited fail-closed Mercado Pago `INV-08` guard) (`#deep-dive`), all 4 team-scale `F03` sub-blocks + **Diagram 2** inline semantic `<svg>` (`#ai-sdd`), and strictly 2 verified `F05` sub-blocks + **Excerpt 2** (`.github/workflows/ci.yml` + `easyeat/backend/pom.xml` JaCoCo `>= 80%` `BUNDLE` gate, strictly stripping historical snapshot percentages and omitting any fabricated debugging sub-block) (`#testing-debugging`) (`FR-007`, `FR-008`, `FR-011`, `FR-012`, `FR-013`, `FR-016`, `FR-017`).

**Independent Test**: Open `http://127.0.0.1:8000/projects/easyeat.html` and audit Blocks 2, 3, 5, 6, and 7 across desktop (`1280px`) and mobile (`320px`, `375px`): confirm both inline semantic `<svg>` diagrams (`role="img"`, `<title>`, `<desc>`, `<figcaption>`, `0` hardcoded hex colors, `0` decorative UI screenshots), both verified `G12---GDSI` `<pre><code>` excerpts (`WebhookSignatureValidator.java` + `ci.yml`/`pom.xml` JaCoCo `BUNDLE >= 80%`), all 4 `F03` team-SDD sub-blocks (`constitution.md` `v2.1.1`, 28 specs, `grill-me` vertical slicing, WCAG/Vitest remediation), strictly 2 `F05` sub-blocks (`0` debugging stub, `0` `CI/CD`, `0` percentages outside `80%`), and local overflow containment with `scrollWidth <= clientWidth` (`quickstart.md` Sections 2.2, 2.3 & 3 Scenario C).

### Verification-First (Red) for User Story 2

> **NOTE: Run baseline checks FIRST and record current failures (Red) before populating Blocks 2, 3, 5, 6, and 7 in `src/projects/easyeat.html`.**

- [ ] T009 [US2] Run baseline Verification-First (Red) checks against `src/projects/easyeat.html` per `specs/003B-easyeat-case-study/quickstart.md` Sections 2.2, 2.3, and 3 (Scenario C), confirming the 2 inline semantic `<svg>` diagrams, the 2 verifiable `G12---GDSI` `<pre><code>` excerpts, and Blocks `#problem`, `#architecture`, `#deep-dive`, `#ai-sdd`, and `#testing-debugging` are currently absent/unpopulated

### Implementation for User Story 2

- [ ] T010 [US2] Populate Block 2 (`#problem`: 4 operational roles, strict multi-tenant data isolation, transactional payment/stock consistency, and preventing chaotic parallel *vibe coding* across a 6-person team in weekly sprints) and Block 3 (`#architecture`: multi-tenant Spring Boot / PostgreSQL + Flyway / Neon / Mercado Pago / Docker-Render technical explanation paired with **Diagram 1** inline semantic `<svg class="cs-diagram__svg" viewBox="0 0 920 430" role="img" aria-labelledby="diag-arch-title diag-arch-desc">` inside `<figure class="cs-diagram"><div class="cs-diagram__frame">` with `<title>`, `<desc>`, `.cs-svg-*` token classes, and `<figcaption class="cs-diagram__caption">`, zero hardcoded hex colors, zero `<img>` screenshots) in `src/projects/easyeat.html` (depends on T009)
- [ ] T011 [US2] Populate Block 5 (`#deep-dive`) in `src/projects/easyeat.html` with 3 structured `.cs-decision` cards (`<dl class="cs-decision__grid">` with explicit `Why`, `Decision`, `Trade-off`, and `Result` entries covering: [1] multi-tenant establishment scoping, Flyway governance & Caffeine/query latency optimization `003`/`008`/`011`/`028`; [2] Mercado Pago Checkout Pro behind `PaymentGatewayPort`, fail-closed `x-signature` verification `INV-08`, `@Transactional` idempotency in `PaymentWebhookService`, and `409 ACTIVE_RESERVATION_EXISTS` handling `014`/`018`; [3] KDS active preparation queue `019` and transactional handoff contracts toward teammate-implemented counter dispatch `020` and 4-digit oral anti-fraud PIN delivery `022` honoring `F04`) plus **Excerpt 1** (`.cs-code-panel` displaying the concise ~26-line verified `WebhookSignatureValidator.isValidSignature` excerpt from `easyeat/backend/src/main/java/com/easyeat/order/service/WebhookSignatureValidator.java` SHA `613efff161b6e5b6399d71e27add3c8898a3dc62`, transparently framed in its caption as the SDD-specified and human-audited fail-closed Mercado Pago guard `INV-08`) (depends on T010)
- [ ] T012 [US2] Populate Block 6 (`#ai-sdd`, `F03`) in `src/projects/easyeat.html` with all 4 team-scale SDD sub-blocks (`Specification Flow` detailing `.specify/memory/constitution.md` `v2.1.1` driving 28 specs `001`–`028` across 9 weekly sprints; `Team Coordination & Spec Handoff` detailing 1 spec/member/sprint on independent story branches with atomic commits and PR + `CI` review; `Human-in-the-Loop Corrections` detailing vertical full-stack slice enforcement via `grill-me` escalation and role design-contract WCAG 2.2 AA / anti-boilerplate remediation preserving unchanged Axios API contracts and passing Vitest suites; and `Verification Evidence`) plus **Diagram 2** inline semantic `<svg class="cs-diagram__svg" viewBox="0 0 920 290" role="img" aria-labelledby="diag-sdd-title diag-sdd-desc">` inside `<figure class="cs-diagram"><div class="cs-diagram__frame">` with `<title>`, `<desc>`, `.cs-svg-*` token classes, and `<figcaption class="cs-diagram__caption">` showing the Scrum + Spec Kit pipeline and human-in-the-loop feedback loop (depends on T011)
- [ ] T013 [US2] Populate Block 7 (`#testing-debugging`, `F05`) in `src/projects/easyeat.html` with strictly 2 verified sub-blocks (cleanly omitting any debugging sub-block or "N/A" stub): (1) Automated Testing & `CI` Gate (labeled strictly `CI`, never `CI/CD`, documenting `mvn -B clean verify`, JUnit 5, Testcontainers PostgreSQL, and the mandatory JaCoCo `>= 80%` `BUNDLE`-level `LINE` and `INSTRUCTION` gate with the real engineering rationale for `BUNDLE` over `PACKAGE` scope and deliberately ungated `BRANCH` without citing any percentage outside `>= 80%`) + **Excerpt 2** (`.cs-code-panel` combining verified `backend-checks` from `.github/workflows/ci.yml` SHA `1e87241fe5ee530c817546781d7860c94910c347` and `jacoco-maven-plugin` `<rule>`/`<excludes>` from `easyeat/backend/pom.xml` SHA `62283a360d58d294ce380949b858d6a3bd45e182`, strictly excluding XML comment lines 173–185 with snapshot percentages); and (2) Pull-Request Contract & Quality Verification (frontend lint, Vitest unit/component suites, production build, and role-scoped WCAG 2.2 AA / visual critique checks) (depends on T012)

### Verification (Green) for User Story 2

- [ ] T014 [US2] Run Verification (Green) checks against `src/projects/easyeat.html` and `src/css/case-study.css` per `specs/003B-easyeat-case-study/quickstart.md` Sections 2.2, 2.3, and 3 (Scenario C), confirming both inline SVGs (`role="img"`, `<title>`, `<desc>`, `<figcaption>`, `0` hardcoded hex colors, `0` `<img>` screenshots inside `<main>`), both verified `G12---GDSI` `<pre><code>` excerpts, all 4 `F03` sub-blocks, strictly 2 `F05` sub-blocks (`0` `CI/CD`, `0` debugging stub, `0` percentages outside `80%`), and local horizontal scrolling on `.cs-diagram__frame` and `<pre>` with `scrollWidth <= clientWidth` across `320px`–`1920px` (depends on T013)

**Checkpoint**: User Stories 1 and 2 (`F04`, `Architecture`, `Deep Dive`, `F03`, `F05`) are both complete and independently verified.

---

## Phase 5: User Story 3 - Navigate Seamlessly from Home `Projects`, Inspect Verified Links, and Review Real Limitations (`US-R2-06 CA-03` + Home Integration, Priority: P1)

**GitHub Issue**: [#42](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/42)

**Goal**: Execute the deterministic 90-second Render `Live Demo` reachability gate (`FR-014`), populate Block 1 (`#overview` + conditional compact `Live Demo Access & Test Credentials` block under Outcome A), implement `src/js/case-study-copy.js` via behavioral Red -> Green TDD (under Outcome A only), populate Block 8 (`#lessons` `F06`), and perform the surgical Home `#projects` update transitioning **only** featured card #1 (`EasyEat`) from `.project-card--unpublished` to `.project-card--published` while preserving all 8 remaining project cards in their non-navigable `Case study coming soon` state with zero `404`s and zero double navigation (`FR-002`, `FR-003`, `FR-004`, `FR-006`, `FR-014`, `FR-014a`, `FR-015`, `FR-016`, `FR-017`).

**Independent Test**: Start at `http://127.0.0.1:8000/#projects`, verify card #1 (`EasyEat`) opens `/projects/easyeat.html` via both card surface and `Read case study →` CTA while preserving strictly 6 compact elements, confirm activating `GitHub ↗` or (under Outcome A) `Live Demo ↗` opens exclusively that external URL with `0` double navigation, confirm the 8 remaining cards stay `.project-card--unpublished` with `0` 404s, verify dual-layer `Live Demo` + credentials consistency against Gate 2, verify quick-copy / rapid-click / clipboard-denied fallback / no-JS resilience on `.cs-demo-access` (Outcome A) or zero orphaned credentials/JS (Outcome B), verify all 8 TOC jumps + top/bottom `Projects` return + closing footer `Contact` jump, and confirm candid `F06` limitations and 6-person team-SDD lessons (`quickstart.md` Sections 1.2, 2.4 & 3 Scenarios A, D & E).

### Pre-Implementation Reachability Gate & Verification-First (Red) for User Story 3

> **NOTE: Run Gate 2 (90s probe) and baseline Red checks FIRST before populating `#overview`/`#lessons`, creating `src/js/case-study-copy.js`, or editing `src/index.html#projects`.**

- [ ] T015 [US3] **Mandatory Gate 2 (`FR-014`)** — Execute the deterministic 90-second Render `Live Demo` reachability probe against `https://easyeat-frontend.onrender.com` per `specs/003B-easyeat-case-study/quickstart.md` Section 1.2 and record the exact timestamped outcome (`OUTCOME A — ACTIVE` [`HTTP 2xx`/`3xx`] or `OUTCOME B — UNAVAILABLE`) governing dual-layer rendering in `src/projects/easyeat.html` and `src/index.html#projects` *(BLOCKS T017–T020)*
- [ ] T016 [US3] Run baseline Verification-First (Red) checks across `src/index.html#projects` and `src/projects/easyeat.html` per `specs/003B-easyeat-case-study/quickstart.md` Sections 2.4 and 3 (Scenarios A, D & E), recording current failures: EasyEat card #1 is still `.project-card--unpublished` (`0/9` published), `#overview` and `#lessons` are unpopulated, and (under Outcome A) `src/js/case-study-copy.js` is absent

### Implementation for User Story 3

- [ ] T017 [US3] Populate Block 1 (`#overview`: `<dl class="cs-meta-grid">` with FIUBA GDSI 2026 / 6-person / 9-sprint / 28-spec / 4-role scope, complementary situational framing paragraph without repeating `.cs-hero`'s executive abstract, and — strictly under Gate 2 Outcome A — conditional `.cs-demo-access` `[data-copy-scope]` containing shared `Password123`, Render ~30–60s cold-start warning notice wording `"Allow the first request to finish before retrying."`, the 4 seeded role accounts from `G12---GDSI/README.md`, the owner-authorized Mercado Pago sandbox buyer account from `presentacion-barcelo` badged `Sandbox Test Data · Zero Real Charges` + incognito warning, `hidden` `.cs-copy-btn` triggers, and shared `aria-live="polite"` `[data-copy-status]`, plus directly activatable `Live Demo ↗` in `.cs-actions` without modal interception; under Outcome B, omit `Live Demo`, `.cs-demo-access`, and `<script>` completely) and Block 8 (`#lessons`, `F06`: `.cs-lessons-grid` presenting all 4 verified system limitations [4–5s polling vs WebSockets/SSE, Render free-tier cold starts, PostgreSQL `BYTEA` media storage vs object storage, `CI` without automated CD] and 2 6-person team-SDD coordination lessons [centralized 28-spec authoring bottleneck, cross-branch integration friction], zero hype) in `src/projects/easyeat.html` (depends on T015, T016)
- [ ] T018 [US3] **Behavioral TDD (Red) for `src/js/case-study-copy.js` *(Outcome A only — skip cleanly under Outcome B)*** — Run browser/DevTools checks against the live `#overview` `.cs-demo-access` DOM in `src/projects/easyeat.html` before creating `src/js/case-study-copy.js`, confirming all `[data-copy-text]` buttons remain `hidden` and all three interactive seams currently fail (progressive reveal + clipboard copy + `aria-live="polite"` feedback + `~2.5s` reset; rapid repeated-click race/timer guard; clipboard-denied visible `<code>` text-selection + manual-copy fallback) per `specs/003B-easyeat-case-study/quickstart.md` Section 3 (Scenario D) (depends on T017)
- [ ] T019 [US3] *(Outcome A only — skip cleanly under Outcome B)* Create zero-dependency `src/js/case-study-copy.js` (mirroring `src/js/contact.js` resilience without modifying `src/js/contact.js`: progressive reveal of `[data-copy-text]` buttons inside `[data-copy-scope]`, `navigator.clipboard.writeText` with per-button monotonic sequence guard and `2500ms` reset timer, shared `[data-copy-status]` `aria-live="polite"` announcer via `requestAnimationFrame`, and visible `<code>` text-selection + persistent manual-copy fallback on missing/denied clipboard API with zero `document.execCommand`) and wire `<script src="../js/case-study-copy.js" defer></script>` in `src/projects/easyeat.html` `<head>` (depends on T018)
- [ ] T020 [P] [US3] Perform surgical Home integration update on featured card #1 (`EasyEat`) ONLY inside `<section class="projects" id="projects">` in `src/index.html`: change `project-card--unpublished` to `project-card--published`, replace `<span class="project-card__status">...</span>` with `<a class="project-card__cta" href="projects/easyeat.html" aria-label="Read EasyEat case study"><span>Read case study</span><span aria-hidden="true">&rarr;</span></a>` preserving strictly the 6 compact summary elements and zero nested `<a>` tags, synchronize EasyEat's `Live Demo ↗` external link with Gate 2 (`retain` under Outcome A, `omit` cleanly under Outcome B), and leave the 8 remaining project cards (`RoomRTC`, `Engineering Portfolio`, `PSA & PMTool`, `Balatro Clone`, `Balatro Web`, `API-CRUD`, `Real-Time Chat`, `Sokoban`), `#about`, `#profile`, and `#footer` strictly unmodified (depends on T015, T016)

### Verification (Green) for User Story 3

- [ ] T021 [US3] Run Verification (Green) checks across `src/index.html#projects`, `src/projects/easyeat.html`, and (under Outcome A) `src/js/case-study-copy.js` per `specs/003B-easyeat-case-study/quickstart.md` Sections 2.4 and 3 (Scenarios A, D & E), confirming `1/9` published (`EasyEat`) + `8/9` unpublished (`Case study coming soon`, `0` 404s), `0` nested `<a>` and `0` double navigation on card #1 `GitHub`/`Live Demo` activation, 100% dual-layer `Live Demo` + credentials consistency with Gate 2, passing behavioral quick-copy / rapid-click / clipboard-denied fallback / no-JS checks (under Outcome A) or zero orphaned credentials/JS (under Outcome B), working 8-anchor TOC + top/bottom `Projects` return + closing footer `Contact` jump, and candid `F06` reflection (depends on T017, T020; and T019 under Outcome A)

**Checkpoint**: User Stories 1, 2, and 3 (complete end-to-end EasyEat flagship case study + Home `#projects` integration) are complete and independently verified.

---

## Phase 6: User Story 4 - Synchronize Release R2 Governance and Traceability Continuity (Priority: P2)

**GitHub Issue**: [#43](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/43)

**Goal**: Preserve `#footer` (`6/2`), `#about`, and `#profile` untouched, and synchronize `docs/producto/PORTFOLIO_TRACEABILITY.md` (neutral professional Spanish) and `README.md` with `SPEC-03B`'s published EasyEat case study, timestamped 90-second `Live Demo` verification outcome, and updated Home publication count (`1/9` published, `8/9` unpublished) (`FR-018`, `SC-007`).

**Independent Test**: Verify `#footer` on `/` stays at `6` navigable `Currently Available` links + `2` non-interactive `In Development` indicators, inspect `git diff src/index.html` confirming zero changes inside `#about`, `#profile`, `#footer`, or cards #2–#9, and audit `docs/producto/PORTFOLIO_TRACEABILITY.md` and `README.md` line-by-line against the live site (`quickstart.md` Section 3 Scenario F).

### Verification-First (Red) for User Story 4

> **NOTE: Audit repository governance docs FIRST to record current pre-`SPEC-03B` drift (Red) before updating them.**

- [ ] T022 [US4] Run baseline Verification-First (Red) audit against `src/index.html` (`#footer`, `#about`, `#profile`), `docs/producto/PORTFOLIO_TRACEABILITY.md`, and `README.md` per `specs/003B-easyeat-case-study/quickstart.md` Section 3 (Scenario F), confirming `PORTFOLIO_TRACEABILITY.md` and `README.md` do not yet record `SPEC-03B` EasyEat decisions, Gate 2 `Live Demo` outcome, or the `1/9` published / `8/9` unpublished state

### Implementation for User Story 4

- [ ] T023 [P] [US4] Update `docs/producto/PORTFOLIO_TRACEABILITY.md` (neutral professional Spanish): update header `Scope actual` (`1/9 publicados`) and `Ultima actualizacion`; update `PROJECTS (Section 04)` publication status to `1/9 publicados (EasyEat en src/projects/easyeat.html) · 8/9 en estado no navegable (Case study coming soon)`; add Section 3 table `CASO DE ESTUDIO: EASYEAT (SPEC-03B — src/projects/easyeat.html)` recording blueprint-to-published transition (`canonical` + text-only OG, `og:image`/`MIS-03` deferred to `SPEC-10`), 2 inline token-driven SVGs, 9-row `F04` partition (`001`–`028`, zero teammate names, branch `029` excluded), SDD-framed `WebhookSignatureValidator.java` excerpt, `CI`/JaCoCo `BUNDLE >= 80%` excerpt, timestamped Gate 2 90s `Live Demo` outcome (`ACTIVE`/`UNAVAILABLE`), and conditional `src/js/case-study-copy.js` decision; confirm `FOOTER` (`6/2`), `ABOUT`, and `ENGINEERING PROFILE` entries remain accurate (depends on T021, T022)
- [ ] T024 [P] [US4] Update `README.md` `Structure` tree under `src/` to add `src/projects/easyeat.html` (`EasyEat Flagship case study — 1/9 published`) and (strictly under Gate 2 Outcome A) `src/js/case-study-copy.js` (`Progressive quick-copy for case-study demo credentials`), keeping `Sections (in progress)` accurate (depends on T021, T022)

### Verification (Green) for User Story 4

- [ ] T025 [US4] Run Verification (Green) Scenario F checks confirming `#footer` remains `6` navigable `Currently Available` / `2` non-interactive `In Development`, `git diff src/index.html` contains zero edits inside `#about`, `#profile`, `#footer`, or cards #2–#9, and `docs/producto/PORTFOLIO_TRACEABILITY.md` + `README.md` match the live post-`SPEC-03B` state 100% per `specs/003B-easyeat-case-study/quickstart.md` Section 3 (Scenario F) (depends on T023, T024)

**Checkpoint**: All four User Stories (`US1`–`US4`) are complete and independently verified.

---

## Phase 7: Polish & Cross-Cutting Quality Gates

**GitHub Issue**: [#44](https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io/issues/44)

**Purpose**: Run final cross-story deterministic static audits, full multi-viewport browser and WCAG 2.2 AA QA across both `/#projects` and `/projects/easyeat.html`, and complete the five mandatory Constitutional Definition of Done gates before closing `SPEC-03B`.

- [ ] T026 Run all deterministic static verification commands (untouched module diff guard for `src/css/tokens.css`/`src/css/base.css`/`src/css/projects.css`/`src/js/contact.js`/`src/projects/_template.html`, token compliance in `src/css/case-study.css` including typography/spacing/stroke literals and both inline SVGs, anti-hype/`CI`-only/percentage/metadata/8-section/2-excerpt/9-row `001`–`028` `#ownership` audit, `1/9` published + `8/9` unpublished count, dual-layer `Live Demo` + disk `src/js/case-study-copy.js` synchronization, and zero nested interactive elements) from `specs/003B-easyeat-case-study/quickstart.md` Sections 2.1–2.4
- [ ] T027 Execute full multi-viewport browser & accessibility QA over local HTTP (`python3 -m http.server 8000 --bind 127.0.0.1 --directory src`) across all 9 viewports (`320px`, `360px`, `375px`, `768px`, `900px`, `1024px`, `1280px`, `1440px`, `1920px`) on both `/#projects` and `/projects/easyeat.html`, verifying `scrollWidth <= clientWidth` everywhere (`.table-scroll`, `.cs-diagram__frame`, and `.cs-code-panel__pre` scrolling locally), WCAG 2.2 AA contrast & non-color-only cues, full keyboard traversal + visible `:focus-visible` outlines, `>= 44x44px` mobile/touch targets, `prefers-reduced-motion: reduce`, JavaScript-disabled operability, `0` `404`s, and `0` console errors per `specs/003B-easyeat-case-study/quickstart.md` Section 3 (Scenarios A–F) (depends on T026)
- [ ] T028 Complete final editorial truthfulness, `F04` ownership integrity, and 5-gate constitutional Definition of Done sign-off across `src/projects/easyeat.html`, `src/css/case-study.css`, `src/js/case-study-copy.js` (if Gate 2 Outcome A), `src/index.html`, `docs/producto/PORTFOLIO_TRACEABILITY.md`, and `README.md` against `.specify/memory/constitution.md` `v1.2.0`, `.agents/skills/shadcn/SKILL.md`, and `specs/003B-easyeat-case-study/spec.md` (`SC-001`–`SC-007`) (depends on T027)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: Starts only once `SPEC-03` is implemented and merged on the target branch (`T001` Gate 1 blocks `T002` and all subsequent phases).
- **Phase 2 (Foundational)**: Depends on Phase 1 completion (`T003` -> parallel `T004` + `T005`) — **BLOCKS** all User Story phases (`US1`–`US4`).
- **Phase 3 (`US1`, P1 MVP)** -> **Phase 4 (`US2`, P1)** -> **Phase 5 (`US3`, P1)**: Execute sequentially on `src/projects/easyeat.html` to prevent merge/edit collisions on the same HTML file (`T020` in `US3` edits disjoint `src/index.html` and can run in parallel with `T017`–`T019` once Gate 2 `T015` and Red `T016` finish).
- **Phase 6 (`US4`, P2)**: Depends on `US3` (`T021`) completion so `PORTFOLIO_TRACEABILITY.md` (`T023`) and `README.md` (`T024`) accurately reflect the live published site and timestamped Gate 2 `Live Demo` outcome (`T023` and `T024` touch disjoint files and run in parallel).
- **Phase 7 (Polish & Cross-Cutting QA)**: Depends on Phases 3–6 completion (`T026` -> `T027` -> `T028`).

### User Story Dependencies

- **User Story 1 (`US1`, P1 — MVP)**: Depends strictly on Phase 2 (`T004`, `T005`). Independently testable via Scenario B (`#ownership` `F04`).
- **User Story 2 (`US2`, P1)**: Depends on Phase 2 and sequential HTML ordering after `US1` (`T008`). Independently testable via Scenario C (`#problem`, `#architecture`, `#deep-dive`, `#ai-sdd`, `#testing-debugging`).
- **User Story 3 (`US3`, P1)**: Depends on Phase 2, sequential HTML ordering after `US2` (`T014`), and Gate 2 (`T015` 90-second Render probe). Independently testable via Scenarios A, D, and E (`#projects` card #1 <-> `easyeat.html`, conditional credentials & `case-study-copy.js`, `#lessons`).
- **User Story 4 (`US4`, P2)**: Depends on `US3` (`T021`) so governance docs match final live files and Gate 2 outcome 1:1. Independently testable via Scenario F.

### Within Each User Story (Red -> Green TDD Cycle)

1. Run **Verification-First (Red)** assertions (`quickstart.md`) and confirm failures before editing source files.
2. Execute implementation tasks (`T018` -> `T019` adds a dedicated behavioral Red -> Green cycle for `src/js/case-study-copy.js` under Gate 2 Outcome A).
3. Run **Verification (Green)** assertions confirming every previously failing check now passes before advancing to the next story.

---

## Parallel Opportunities & Examples

### Phase 1 (Setup — Sequential Gate)
```text
# Execute in order (T002 depends on Gate 1 T001):
T001: Execute Gate 1 (SPEC-03 prerequisites present) & verify local HTTP preview
T002: Audit pre-SPEC-03B baseline in src/index.html, docs/producto/PORTFOLIO_TRACEABILITY.md & README.md
```

### Phase 2 (Foundational — After `T003`)
```text
# Run concurrently across disjoint files:
T004: Extend src/css/case-study.css with inline SVG (.cs-svg-*) & conditional credentials/quick-copy (.cs-demo-access*, .cs-copy-*) styles
T005: Scaffold published page shell src/projects/easyeat.html from src/projects/_template.html
```

### Phase 5 (User Story 3 — After Gate 2 `T015` & Red `T016`)
```text
# Run concurrently across disjoint files (src/projects/easyeat.html vs. src/index.html):
Stream A: T017 (#overview, conditional credentials, #lessons in src/projects/easyeat.html) -> T018 (Red JS behavioral checks) -> T019 (Create src/js/case-study-copy.js & wire defer script)
Stream B: T020 [P] (Surgical EasyEat card #1 update in src/index.html#projects)
# Converge on T021 (Green end-to-end verification of US3)
```

### Phase 6 (User Story 4 — After `T022` Red Audit)
```text
# Run concurrently across disjoint documentation files:
T023 [US4]: Update docs/producto/PORTFOLIO_TRACEABILITY.md (SPEC-03B decisions, 90s Live Demo outcome, 1/9 published)
T024 [US4]: Update README.md (src/projects/easyeat.html and conditional src/js/case-study-copy.js in Structure tree)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Confirm **Gate 1 (`SPEC-03` merged)** in **Phase 1 (`T001`–`T002`)** and complete **Phase 2 (`T003`–`T005`)**.
2. Execute **Phase 3: US1 (`T006`–`T008`)** -> **STOP and VALIDATE** independently that `/projects/easyeat.html#ownership` delivers the audited 9-row `F04` Ownership Matrix across `001`–`028` (MVP credibility core).

### Incremental Delivery (Full `SPEC-03B` Closure)
1. Complete **Phase 1 + Phase 2** -> Published shell & shared CSS primitives ready (`0` 404s).
2. Add **Phase 3 (`US1`: `F04` Ownership Matrix)** -> Verify Green independently (`T008`).
3. Add **Phase 4 (`US2`: Problem, Architecture + SVG 1, Deep Dive + Excerpt 1, `F03` + SVG 2, `F05` + Excerpt 2)** -> Verify Green independently (`T014`).
4. Add **Phase 5 (`US3`: Gate 2 90s `Live Demo` probe, Overview + conditional credentials + behavioral TDD `src/js/case-study-copy.js`, `F06`, surgical Home card #1 publish)** -> Verify Green independently (`T021`).
5. Add **Phase 6 (`US4`: `PORTFOLIO_TRACEABILITY.md` & `README.md` sync, `#footer`/`#about`/`#profile` intact)** -> Verify Green independently (`T025`).
6. Run **Phase 7 (`T026`–`T028`)** -> Complete 5-gate constitutional Definition of Done sign-off closing `SPEC-03B` and unlocking `SPEC-04` (`RoomRTC` & `Engineering Portfolio`).

---

## Notes

- `[P]` marks strictly parallelizable tasks touching disjoint files with zero dependency on incomplete tasks in the same wave.
- `[US1]`–`[US4]` map 1:1 to the four User Stories in [spec.md](spec.md).
- Zero out-of-scope work (publishing any other case study [`SPEC-04`/`06`/`07`], linking `About` pillars [`SPEC-05`], editing `Engineering Profile` [`SPEC-09`], `Engineering Practices`, `Algorithms & Data Structures`, `Global Nav`, `og:image`/`MIS-03` [`SPEC-10`], decorative UI screenshots, teammate names/handles, unmerged branch `029`, percentages outside `>= 80%`, `CI/CD` labels, `Video Walkthrough` stubs, or fabricated debugging narratives) is included.
- Commit cleanly per completed phase or logical story increment during `/speckit-implement`.
