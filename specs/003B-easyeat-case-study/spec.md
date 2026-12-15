# Feature Specification: EasyEat Deep Case Study

**Feature Branch**: `003B-easyeat-case-study`

**Feature Directory**: `specs/003B-easyeat-case-study`

**Source User Story**: `US-R2-06` (Release R2 · Sprint 002 · Activities `A03`, `A04` · Dedicated Flagship Case Study #1 · Scope: `F01`, `F02`, `F03`, `F04`, `F05`, `F06`)

**Created**: 2026-12-15

**Status**: Draft

**Input**: Functional specification for increment `003B` (`US-R2-06`) publishing the dedicated deep case-study page for **EasyEat** (multi-tenant restaurant ordering and operations platform built in Java 21, Spring Boot, and PostgreSQL by a 6-person FIUBA GDSI team across 9 weekly Scrum sprints under Spec-Driven Development with 28 Spec Kit specifications `001`–`028`), built upon the reusable case-study blueprint defined in `003-projects-case-studies`, activating navigation from the Home `Projects` section's featured #1 card while keeping all 8 remaining unpublished projects protected against broken links and 404 errors.

## Clarifications

### Session 2026-12-15

- Q: Because `.specify/extensions.yml` has no `before_specify` hook configured and `SPEC-03` (`003-projects-case-studies`) is currently specified/planned (including Constitution `v1.2.0` alignment in commit `5ec8189`) but not yet implemented, which branch should host `SPEC-03B`? → A: Create branch `003B-easyeat-case-study` from `dev/sprint/002`, integrate commit `5ec8189` (Constitution `v1.2.0` and `SPEC-03` EasyEat alignment), and document `SPEC-03` implementation as an explicit blocking prerequisite in `Assumptions` prior to executing `SPEC-03B` implementation.
- Q: Should the public EasyEat repository (`https://github.com/ValentinoCarmonaS/G12---GDSI`) be audited directly during specification to ground `F03`, `F04`, and `F05` strictly in verifiable repository artifacts? → A: Yes. Direct repository inspection verified 28 merged Spec Kit specifications (`001`–`028`) on `main`, `.specify/memory/constitution.md` (`v2.1.1`), GitHub Actions CI (`mvn -B clean verify`, JaCoCo `>= 80%` `BUNDLE` gate for `LINE` and `INSTRUCTION`, frontend lint/Vitest/build), and merged pull-request authorship across all 28 specs.
- Q: What granularity should EasyEat's `Ownership Matrix` (`F04`) enforce, and how should unmerged work (`029-backend-resource-efficiency`) and teammates' identities be handled? → A: Group `F04` cleanly by functional subsystem/domain (7–9 scannable rows referencing verified spec ranges within `001`–`028` and auditable action verbs), explicitly excluding teammate-implemented specifications (`004`, `007`, `009`, `010`, `012`, `015`, `016`, `020`, `021`, `022`) from personal implementation claims, omitting all teammates' names and handles, and scoping strictly to the 28 merged specifications (`001`–`028`) on `main` (excluding unmerged branch `029`).
- Q: How should `SPEC-03B` reconcile `US-R2-06 CA-03` (include `Live Demo` only if active and verifiable) with `SPEC-03`'s Render free-tier handling? → A: Require active reachability verification (`HTTP 2xx`/`3xx`, permitting a Render free-tier cold-start wake-up retry) prior to publication; if `https://easyeat-frontend.onrender.com` is permanently unavailable, suspended, returns `404`, or returns a persistent `5xx` error after wake-up, omit the `Live Demo` action cleanly from BOTH the EasyEat case-study action bar AND the EasyEat featured card in the Home `Projects` section so both layers stay 100% consistent with zero dead links.
- Q: Which evidence-adaptive sub-blocks of `Testing & Debugging` (`F05`) should `SPEC-03B` mandate? → A: Focus `F05` on two verifiable sub-blocks: (1) Automated Testing & CI Gate (JUnit 5 + Testcontainers PostgreSQL integration tests and GitHub Actions `CI` running `mvn -B clean verify` with the mandatory JaCoCo `>= 80%` `BUNDLE`-level `LINE` and `INSTRUCTION` gate, explaining the real engineering rationale for `BUNDLE` over `PACKAGE` scope without citing unrequested percentages outside the `>= 80%` threshold), and (2) Pull-Request Functional, Contract & Visual Verification (frontend lint, Vitest suites, build verification, and role-scoped WCAG 2.2 AA / visual critique checks) — omitting a step-by-step root-cause debugging sub-block rather than fabricating one.
- Q: Does EasyEat have a verified public `Video Walkthrough`, and what candid limitations and team lessons should `Lessons Learned & Limitations` (`F06`) cover? → A: No verified video walkthrough exists, so the `Video Walkthrough` action MUST be omitted cleanly from the top action bar. `F06` MUST present candid, verified system limitations (4–5 second polling for KDS/counter updates rather than WebSockets/SSE, Render free-tier cold starts, PostgreSQL binary `BYTEA` media storage instead of dedicated object storage, and `CI` without automated continuous deployment) alongside real team-coordination lessons from leading 6 developers under SDD (centralized specification-authoring bottleneck across 28 specs and cross-branch integration friction during parallel sprints).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Audit Leadership and Authorship Boundaries in a 6-Person Team (`US-R2-06 CA-01`) (Priority: P1)

As an evaluator (`R01` Recruiter / Talent Acquisition, `R02` Technical Evaluator, or `R03` Hiring Decision-Maker), I want to inspect EasyEat's `Ownership Matrix` (`F04`) on its dedicated case-study page so I can distinguish unambiguously between Valentino's technical and Spec-Driven Development leadership (authoring all 28 Spec Kit specifications, coordinating per-member execution, and implementing his own assigned subsystems) and the subsystems implemented by the other five teammates, ensuring full accountability before technical interviews.

**Why this priority**: In team projects, credibility depends on truthful ownership boundaries (`OWNERSHIP_FIRST`). Evaluators auditing a 6-person project immediately verify whether the candidate claims teammates' work as their own or documents exact, repository-verifiable boundaries.

**Independent Test**: Can be independently tested by opening the EasyEat case-study page on desktop and mobile viewports, jumping to the `Ownership Matrix` (`F04`) block, verifying the 6-person FIUBA GDSI / 9-sprint team context, checking that Valentino's leadership (`Led`), full 28-spec authorship (`Authored`), per-member coordination, and personally implemented subsystems (`Implemented` / `Collaborated on`) are separated explicitly from teammate-implemented specifications (`004`, `007`, `009`, `010`, `012`, `015`, `016`, `020`, `021`, `022`) marked as excluded from solo implementation, confirming zero teammate names appear, and verifying table readability with zero page-level horizontal overflow.

**Acceptance Scenarios**:

1. **Given** EasyEat was developed by a 6-person team (FIUBA GDSI, 9 weekly sprints: 6 coding sprints and 3 documentation sprints), **When** an evaluator inspects the `Ownership Matrix` (`F04`) on the EasyEat case-study page, **Then** the matrix uses the team-project attribution variant structured cleanly by functional subsystem/domain (7–9 rows covering verified ranges across specs `001`–`028`) with precise auditable action verbs (`Led`, `Authored`, `Implemented`, `Collaborated on`).
2. **Given** Valentino authored the Spec Kit artifacts across the project while sharing coding execution with five teammates, **When** the evaluator reads the attribution rows, **Then** they clearly distinguish:
   - Valentino's Scrum/SDD technical leadership and per-member spec coordination across the 6-person team;
   - Valentino's authorship of all 28 Spec Kit specifications (`001`–`028`) from `specify` through `tasktoissues`;
   - subsystems personally implemented or co-implemented by Valentino (including multi-tenant diner catalog & dietary filtering `003`/`008`/`011`, chef dish management, recipe food-cost, critical stock pause & KDS queue `005`/`006`/`013`/`019`, Mercado Pago checkout & fail-closed webhooks `014`/`018`, Docker/Render/Neon deployment `017`, staff access control & BI analytics `023`, role-scoped UI theme architecture & redesigns `024`–`027`, cross-cutting latency optimization `028`, and collaborative auth/guards `001`/`002`);
   - subsystems implemented by the other five teammates from Valentino's specifications — explicitly labeled as team-owned / excluded from Valentino's solo implementation claims (including RBAC staff & inventory `004`, admin dish approval & pricing `007`, shopping cart `009`, operational schedules `010`, diner pickup slots `012`, individual checkout stock deduction `015`, payment receipt confirmation & branding `016`, counter ready-orders dispatch `020`, live tracking delay adjustment `021`, and 4-digit oral anti-fraud PIN delivery `022`).
3. **Given** editorial privacy and truthfulness rules, **When** the evaluator audits `Ownership Matrix` and the rest of the page, **Then** zero teammates' personal names or handles are published, zero unmerged specifications beyond `001`–`028` are claimed, and zero team-implemented modules are framed as Valentino's solo implementation.

---

### User Story 2 - Verify Team-Scale AI/SDD Process, Real Architecture Decisions, and Testing/CI Evidence (`US-R2-06 CA-02`) (Priority: P1)

As a technical evaluator or hiring decision-maker (`R02`, `R03`) — or recruiter validating engineering rigor (`R01`) — I want to inspect EasyEat's `Architecture`, `Technical Deep Dive & Decisions`, `AI/SDD Process` (`F03`), and `Testing & Debugging` (`F05`) blocks so I can verify that Valentino practiced disciplined, traceable Spec-Driven Development with human-in-the-loop supervision at team scale rather than *vibe coding*, grounded in concrete multi-tenant backend decisions and automated `CI` quality gates.

**Why this priority**: EasyEat is the portfolio's flagship #1 proof of real team-scale SDD (`F03`) combined with Java 21 / Spring Boot / PostgreSQL backend engineering and automated quality verification (`F05`).

**Independent Test**: Can be independently tested by reading the EasyEat case study from `Problem` through `Testing & Debugging`, verifying traceable evidence of Scrum + Spec Kit (`constitution.md`, 28 specs `001`–`028`, human-in-the-loop governance and corrections, and the team-coordination handoff sub-block), verifying structured `Why / Decision / Trade-off / Result` entries covering multi-tenant isolation, Mercado Pago payments/webhooks, KDS and counter operational coordination, and verifying `F05` coverage of JUnit 5, Testcontainers (PostgreSQL), GitHub Actions `CI` (`mvn -B clean verify`, JaCoCo `>= 80%` `BUNDLE` gate for `LINE` and `INSTRUCTION`), and frontend Vitest/lint/build checks with zero fabricated metrics and zero `CI/CD` mislabeling.

**Acceptance Scenarios**:

1. **Given** EasyEat is the portfolio's largest real-world demonstration of team-scale `F03` (AI-assisted SDD), **When** an evaluator reviews the `AI/SDD Process` block, **Then** they find all four team-SDD sub-blocks populated with traceable repository evidence:
   - `Specification Flow`: governance via `.specify/memory/constitution.md` (`v2.1.1`) feeding 28 sequential specifications (`001`–`028`) through `specify` -> `clarify` -> `plan` -> `tasks` -> `analyze` -> `tasktoissues` across 9 weekly Scrum sprints;
   - `Team Coordination & Spec Handoff`: assigning one self-contained specification per team member per iteration, enforcing one independent branch per user story and pull-request validation prior to integration;
   - `Human-in-the-Loop Corrections`: concrete human governance interventions preventing *vibe coding*, including enforcing vertical full-stack end-to-end slices (blocking isolated single-tier work via `grill-me` escalation) and catching/remediating role design-contract WCAG 2.2 AA and anti-boilerplate defects without regressing existing API contracts or Vitest suites;
   - `Verification Evidence`: traceability from specification requirements to automated backend/frontend tests and pull-request `CI` checks.
2. **Given** an evaluator wants concrete backend and system design substance beyond methodology, **When** they inspect `Architecture` and `Technical Deep Dive & Decisions`, **Then** they find a clear multi-tenant & 4-role operational architecture explanation/diagram (Diner, Chef/KDS, Counter Manager with anti-fraud PIN, and Admin with food-cost engine & BI analytics across Java 21, Spring Boot, PostgreSQL + Flyway/Neon, Spring Security/JWT, Docker, and React/TypeScript) plus structured `Why / Decision / Trade-off / Result` records covering at least:
   - multi-tenant establishment scoping, Flyway schema governance, and cross-cutting query/latency optimization;
   - Mercado Pago Checkout Pro integration (`PaymentGatewayPort` boundary), fail-closed `x-signature` webhook verification, idempotent payment processing, and active-reservation conflict handling;
   - KDS active preparation queue and counter operational handoff (explicitly respecting `F04` boundaries between Valentino's KDS implementation `019` and teammate-implemented counter dispatch `020` / anti-fraud PIN `022`).
3. **Given** an evaluator audits engineering verification discipline in `Testing & Debugging` (`F05`), **When** they review the block, **Then** they find two strictly verified sub-blocks:
   - Automated Testing & `CI` Gate: GitHub Actions workflow labeled strictly as `CI` (never `CI/CD`) executing `mvn -B clean verify` with JUnit 5, Testcontainers (PostgreSQL), and the mandatory JaCoCo `>= 80%` `BUNDLE`-level `LINE` and `INSTRUCTION` gate (including the documented engineering trade-off of gating `BUNDLE` rather than `PACKAGE` so shared packages do not break teammates' parallel specs, and without citing unrequested coverage percentages outside `>= 80%`);
   - Pull-Request Contract & Quality Verification: frontend linting, Vitest test suites, build verification, and role-scoped visual/WCAG 2.2 AA compliance checks prior to merge — cleanly omitting an unsubstantiated step-by-step debugging sub-block.

---

### User Story 3 - Navigate Seamlessly from Home `Projects`, Inspect Verified Links, and Review Real Limitations (`US-R2-06 CA-03` + Home Integration) (Priority: P1)

As an evaluator (`R01`, `R02`, or `R03`), I want to open EasyEat directly from its featured #1 card in the Home `Projects` section (or via its direct shareable URL), navigate back to `Projects` or straight to `Contact`, access active external links to GitHub and (only if live and verified) Live Demo, and read candid system limitations and team lessons learned (`F06`) so I can finish an end-to-end evaluation without broken links or hype.

**Why this priority**: Publishing EasyEat turns the portfolio's first Home card into a working two-layer evaluation journey (`Home` synthesis <-> shareable `Case Study` depth) while enforcing link truthfulness and candid engineering reflection (`F02`, `F06`).

**Independent Test**: Can be independently tested by starting at the Home `Projects` section, verifying that EasyEat's featured #1 card is now published and navigable (both card surface and detail CTA open the EasyEat case-study page while direct `GitHub` and conditional `Live Demo` links open independently without double navigation), confirming the other 8 Home cards still display their non-navigable `Case study coming soon` status with zero 404s, testing the EasyEat page's shareable URL, top return control to `Projects`, in-page section index (listing all 8 rendered blocks), top redundant action bar (`GitHub` mandatory, `Live Demo` conditionally verified, `Video Walkthrough` cleanly omitted), `Lessons Learned & Limitations` (`F06`), and compact closing footer (`Projects` return + `Contact` jump).

**Acceptance Scenarios**:

1. **Given** an evaluator scrolls to the Home `Projects` section after `SPEC-03B` is deployed, **When** they inspect the 9-project catalog, **Then** EasyEat's featured #1 card transitions from unpublished to published (exposing an active detail call to action and card-surface navigation to EasyEat's dedicated shareable URL while preserving strictly the 6 compact summary elements and independently clickable `GitHub` / conditional `Live Demo` links), AND the remaining 8 projects remain protected as non-navigable unpublished cards (`Case study coming soon`) with zero 404 errors.
2. **Given** an evaluator opens the EasyEat case-study page directly or from Home `Projects`, **When** they inspect its navigation and action controls, **Then** they find:
   - a unique, bookmarkable shareable URL;
   - a prominent top return control navigating directly back to the Home `Projects` section;
   - an accessible in-page section index listing all 8 canonical blocks present on the EasyEat page (`Overview & Context`, `Problem`, `Architecture`, `Ownership Matrix`, `Technical Deep Dive & Decisions`, `AI/SDD Process`, `Testing & Debugging`, `Lessons Learned & Limitations`);
   - a redundant top action bar with an active, verified `GitHub` link (`https://github.com/ValentinoCarmonaS/G12---GDSI`), a conditional `Live Demo` link (`https://easyeat-frontend.onrender.com`, included strictly if active and verified reachable with `HTTP 2xx`/`3xx`, and cleanly omitted from both the case study and Home card if unavailable), and zero `Video Walkthrough` control;
   - a compact closing footer after `Lessons Learned & Limitations` offering direct navigation back to Home `Projects`, a direct jump to Home `Contact`, and concise identity/professional links (without duplicating Home's `Portfolio Status` map).
3. **Given** the evaluator finishes reading the case study in `Lessons Learned & Limitations` (`F06`), **When** they inspect the closing reflection, **Then** they find candid, concrete technical limitations (4–5 second polling for KDS/counter updates instead of WebSockets/SSE, Render free-tier cold starts, PostgreSQL binary `BYTEA` storage for avatars/logos instead of external object storage, and `CI` without automated continuous deployment) paired with real team-coordination lessons learned from leading 6 people across 9 sprints under SDD (centralized specification-authoring bottleneck across 28 specs and cross-branch integration friction during parallel feature work), written with zero hype adjectives.

---

### User Story 4 - Synchronize Release R2 Governance and Traceability Continuity (Priority: P2)

As a technical reviewer auditing this repository as verifiable SDD evidence (`F03`), once EasyEat's dedicated case study is published, I expect the Home `Projects` state, `Footer`, untouched deferred sections (`About`, `Engineering Profile`), and repository traceability documentation (`docs/producto/PORTFOLIO_TRACEABILITY.md` and `README.md`) to remain 100% consistent with the live site.

**Why this priority**: Enforces Constitutional Principle VI (Continuous Traceability) across incremental Release R2 slices without prematurely modifying sections owned by downstream specs (`SPEC-05`, `SPEC-09`).

**Independent Test**: Can be independently tested by confirming `Footer`'s `Portfolio Status` remains accurately at 6 navigable `Currently Available` links + 2 non-interactive `In Development` indicators, confirming `About` and `Engineering Profile` contain zero unauthorized modifications or premature links, and auditing `docs/producto/PORTFOLIO_TRACEABILITY.md` (and `README.md` if project inventory status is listed) for synchronized `SPEC-03B` decisions and live published-case state (1 of 9 published, 8 of 9 unpublished).

**Acceptance Scenarios**:

1. **Given** `SPEC-03B` publishes EasyEat as the first of 9 case studies while `SPEC-04`–`SPEC-09` remain upcoming, **When** a reviewer audits Home sections outside `Projects`, **Then** `Footer` preserves its 6 `Currently Available` / 2 `In Development` map accurately, and `About` and `Engineering Profile` remain unmodified with zero broken or premature links to case studies.
2. **Given** `SPEC-03B` completes implementation and verification, **When** repository governance documents are audited before closing the increment, **Then** `docs/producto/PORTFOLIO_TRACEABILITY.md` records EasyEat's case-study publication decisions, live-demo verification outcome, and updated publication count (`1/9` published, `8/9` unpublished) with zero contradictions against the live site.

---

### Edge Cases

- **Unavailability or cold-start failure of Render `Live Demo` (`https://easyeat-frontend.onrender.com`)**: Before finalizing publication, `https://easyeat-frontend.onrender.com` MUST be actively verified for reachability (allowing a wake-up retry for Render free-tier cold starts). If the deployment is permanently unavailable, suspended, returns `404`, or returns a persistent `5xx` error, the `Live Demo` link MUST be omitted completely — with zero disabled stub, zero dead link, and zero broken badge — from BOTH the EasyEat case-study action bar AND the EasyEat featured card in Home `Projects`, keeping both layers synchronized.
- **Activating direct external links inside EasyEat's newly published Home card**: Once EasyEat's Home card transitions from unpublished to published (supporting card-surface and detail-CTA navigation), clicking or keyboard-activating `GitHub` or (when present) `Live Demo` MUST open exclusively that external destination without triggering simultaneous navigation to the EasyEat case-study page and without nested interactive elements.
- **Preserving anti-404 protection for the 8 remaining unpublished projects**: Publishing EasyEat MUST activate case-study navigation exclusively for EasyEat (`1 of 9`). All 8 remaining cards (`RoomRTC`, `Engineering Portfolio`, `PSA & PMTool`, `Balatro Clone`, `Balatro Web`, `API-CRUD`, `Real-Time Chat`, `Sokoban`) MUST remain non-navigable with their explicit `Case study coming soon` status and zero 404 errors.
- **Absent optional artifacts (`Video Walkthrough` and step-by-step debugging sub-block)**: Because EasyEat has no verified public video walkthrough and no fabricated step-by-step debugging narrative, the `Video Walkthrough` action MUST be absent from the top action bar and `Testing & Debugging` (`F05`) MUST render only its two verified sub-blocks (Automated Testing & `CI` Gate; Pull-Request Contract & Quality Verification) with zero "N/A" placeholders or empty containers.
- **Strict exclusion of teammates' names, unmerged specs, and unrequested coverage figures**: The case study MUST NOT publish teammates' personal names or handles, MUST NOT reference unmerged work outside specs `001`–`028` (such as branch `029`), and MUST NOT publish coverage percentages outside the verified `JaCoCo >= 80%` `CI` gate.
- **Wide `Ownership Matrix` tables, architecture diagrams, and code/spec excerpts on narrow mobile viewports**: Multi-column ownership rows, multi-tenant architecture/SDD flow diagrams, and code or specification excerpts MUST remain contained inside responsive or locally scrollable artifact containers with zero page-level horizontal overflow across mobile, tablet, desktop, and ultrawide viewports.
- **Keyboard-only navigation, assistive technology, reduced motion, and no-scripting resilience**: Evaluators using only a keyboard or screen reader MUST be able to open EasyEat from Home `Projects`, navigate the top return control, top action bar, in-page section index, ownership table headers/cells, and closing footer with visible focus indicators, non-color-only ownership/status cues, descriptive accessible labels, reduced-motion respect, and full static operability without requiring client-side scripting.

## Requirements *(mandatory)*

### Functional Requirements

#### Reusable Template Continuity & Home `Projects` Integration

- **FR-001**: The EasyEat case study MUST be built strictly on top of the reusable case-study page blueprint established in `003-projects-case-studies`, exposing its own unique, bookmarkable, shareable URL suitable for direct sharing with recruiters, technical evaluators, and hiring managers.
- **FR-002**: Publishing EasyEat MUST update EasyEat's featured #1 summary card in the Home `Projects` section from its unpublished state (`Case study coming soon`) to its published navigable state — enabling both card-surface and explicit detail-CTA navigation directly to EasyEat's case-study page while preserving strictly the 6 compact summary elements defined in `003-projects-case-studies` and keeping direct external links (`GitHub` and, if active, `Live Demo`) independently operable without double navigation.
- **FR-003**: All 8 remaining projects in the Home `Projects` catalog (`RoomRTC`, `Engineering Portfolio`, `PSA & PMTool`, `Balatro Clone`, `Balatro Web`, `API-CRUD`, `Real-Time Chat`, `Sokoban`) MUST remain protected in their non-navigable unpublished state (`Case study coming soon`) with zero broken links and zero 404 errors.
- **FR-004**: The EasyEat case-study page MUST include a prominent top return control navigating directly back to the Home `Projects` section, an accessible in-page section index listing all 8 canonical semantic blocks actually rendered on the page, and a compact closing footer after the final section providing direct return to Home `Projects`, a direct jump to Home `Contact`, and concise identity/professional links without repeating Home's `Portfolio Status` map.

#### Canonical Case-Study Structure (`F01`–`F06`)

- **FR-005**: The EasyEat case-study page MUST render all 8 canonical semantic blocks from the reusable template in exact predictable order, authored with Flagship technical depth and zero filler:
  1. `Overview & Context`
  2. `Problem`
  3. `Architecture`
  4. `Ownership Matrix` (`F04`)
  5. `Technical Deep Dive & Decisions`
  6. `AI/SDD Process` (`F03`)
  7. `Testing & Debugging` (`F05`)
  8. `Lessons Learned & Limitations` (`F06`)
- **FR-006**: `Overview & Context` MUST state EasyEat's verified factual scope concisely: FIUBA GDSI academic team project (2026), 6-person team, 9 weekly Scrum sprints (6 coding sprints + 3 documentation sprints), 28 Spec Kit specifications (`001`–`028`), `Flagship` tier and `Team · 6` collaboration badges, verified core technology stack (`Java 21`, `Spring Boot`, `PostgreSQL`, `Flyway`, `Neon`, `Spring Security / JWT`, `Docker`, `Testcontainers`, `JaCoCo`, `Mercado Pago`, `React / TypeScript`, `Vitest`), and a concise technical abstract positioning EasyEat as a multi-tenant restaurant ordering and operations platform and verifiable team-scale SDD showcase.
- **FR-007**: `Problem` MUST articulate the real domain and coordination constraints EasyEat solved: supporting four distinct operational roles (Diner, Chef/KDS, Counter Manager, and Restaurant Admin) under strict multi-tenant data isolation, transactional payment and stock consistency, and preventing chaotic parallel *vibe coding* across a 6-person team working in weekly sprints.
- **FR-008**: `Architecture` MUST present a clear explanation and at least one structured visual technical artifact (such as a multi-tenant & 4-role operational architecture diagram with an informative caption) showing how diners, kitchen KDS, counter dispatch, and admin food-cost/BI modules interact through the Spring Boot backend, PostgreSQL/Flyway persistence layer, Mercado Pago payment/webhook boundary, and Docker/Render containerized deployment.

#### Explicit Authorship & Ownership Matrix (`F04` — `CA-01`)

- **FR-009**: `Ownership Matrix` (`F04`) MUST render the team-project attribution variant grouped cleanly into 7–9 functional subsystem rows referencing verified specification ranges within `001`–`028` and using evidence-backed auditable action verbs (`Led`, `Authored`, `Implemented`, `Collaborated on`), explicitly distinguishing:
  - Valentino's Scrum and SDD technical leadership across the 6-person team and coordination of per-member specification assignment;
  - Valentino's end-to-end authorship of all 28 Spec Kit specifications (`001`–`028`) from `specify` through `tasktoissues`;
  - subsystems personally implemented or co-implemented by Valentino (diner profile & multi-tenant catalog/filters `003`/`008`/`011`; chef dish management, recipe food-cost, critical stock pause & KDS queue `005`/`006`/`013`/`019`; Mercado Pago checkout & fail-closed webhooks `014`/`018`; Docker/Render/Neon deployment `017`; staff access control & BI analytics `023`; role-scoped UI theme architecture & redesigns `024`–`027`; cross-cutting latency optimization `028`; and collaborative authentication/guards `001`/`002`);
  - subsystems implemented by the other five teammates from Valentino's specifications — explicitly demarcated as team-owned and excluded from Valentino's solo implementation claims (`004` RBAC staff & inventory, `007` admin dish approval & pricing, `009` shopping cart, `010` operational schedules, `012` diner pickup slots, `015` checkout stock deduction, `016` payment confirmation receipts & branding, `020` counter dispatch board, `021` live tracking delay adjustment, and `022` 4-digit oral anti-fraud PIN delivery).
- **FR-010**: `Ownership Matrix` and all narrative blocks MUST omit teammates' personal names and GitHub handles, MUST NOT reference unmerged work outside specs `001`–`028` (excluding branch `029`), and MUST NOT frame any teammate-implemented module as Valentino's sole implementation.

#### Technical Decisions & Team-Scale `AI/SDD Process` (`F03` — `CA-02`)

- **FR-011**: `Technical Deep Dive & Decisions` MUST present concrete engineering decisions structured explicitly in `Why / Decision / Trade-off / Result` format — accompanied by readable technical artifact excerpts where helpful (such as verifiable contract/workflow/configuration excerpts) — covering at minimum:
  1. multi-tenant establishment scoping, relational schema evolution via Flyway, and cross-cutting query/caching latency optimization;
  2. Mercado Pago Checkout Pro integration behind a gateway port abstraction, fail-closed `x-signature` webhook verification, idempotent payment processing, and active-reservation conflict handling;
  3. KDS active preparation workflow (`019`) and operational handoff contracts toward counter dispatch (`020`) and anti-fraud PIN delivery (`022`), explicitly honoring `F04` implementation boundaries.
- **FR-012**: `AI/SDD Process` (`F03`) MUST include all four team-scale sub-blocks defined in the reusable template, grounded exclusively in verifiable repository artifacts:
  1. `Specification Flow`: project governance via `.specify/memory/constitution.md` (`v2.1.1`) driving 28 sequential specifications (`001`–`028`) through `specify` -> `clarify` -> `plan` -> `tasks` -> `analyze` -> `tasktoissues` across 9 weekly Scrum sprints;
  2. `Team Coordination & Spec Handoff`: coordinating a 6-person team by assigning one specification per member per iteration, isolating each story on an independent branch, and requiring pull-request review and `CI` verification before merging;
  3. `Human-in-the-Loop Corrections`: concrete examples of human engineering judgment preventing *vibe coding*, including enforcing vertical full-stack end-to-end slices (halting single-tier work for human escalation via `grill-me`) and remediating role design-contract WCAG 2.2 AA and anti-boilerplate defects without altering API contracts or weakening Vitest suites;
  4. `Verification Evidence`: traceability linking specifications and task lists to automated test execution and pull-request `CI` checks, supported by a clear visual pipeline diagram or structured workflow artifact.

#### Testing, Verification & `CI` Gate (`F05` — `CA-02`)

- **FR-013**: `Testing & Debugging` (`F05`) MUST render strictly its two verified sub-blocks (cleanly omitting any fabricated step-by-step debugging sub-block):
  1. **Automated Testing & `CI` Gate**: GitHub Actions pipeline labeled strictly as `CI` (never `CI/CD`) executing `mvn -B clean verify` with JUnit 5, Testcontainers (PostgreSQL) integration tests, and the mandatory JaCoCo `>= 80%` `BUNDLE`-level `LINE` and `INSTRUCTION` coverage gate — explicitly documenting the engineering rationale for `BUNDLE` scope over `PACKAGE` scope (preventing shared packages from breaking parallel teammates' specs) and deliberately leaving `BRANCH` ungated without citing unrequested coverage percentages outside `>= 80%`;
  2. **Pull-Request Contract & Quality Verification**: frontend linting, Vitest unit/component test suites, production build verification, and role-scoped WCAG 2.2 AA / visual critique checks enforced before merging pull requests.

#### External Links (`F02`) & Lessons Learned / Limitations (`F06` — `CA-03`)

- **FR-014**: The EasyEat case-study top action bar MUST expose:
  - an active, verified `GitHub` link pointing to `https://github.com/ValentinoCarmonaS/G12---GDSI` (mandatory);
  - a conditional `Live Demo` link pointing to `https://easyeat-frontend.onrender.com`, included ONLY if actively verified reachable (`HTTP 2xx`/`3xx`, allowing a Render free-tier cold-start wake-up retry) prior to publication; if permanently unavailable, suspended, `404`, or returning persistent `5xx` errors, `Live Demo` MUST be omitted cleanly from BOTH the EasyEat case-study action bar AND the EasyEat featured card in Home `Projects`;
  - zero `Video Walkthrough` control (cleanly omitted since no verified public video exists).
- **FR-015**: `Lessons Learned & Limitations` (`F06`) MUST present candid, factual engineering reflection covering both concrete system limitations (4–5 second polling for KDS/counter updates rather than WebSockets/SSE, Render free-tier cold starts, PostgreSQL binary `BYTEA` storage for user avatars and restaurant logos instead of dedicated object storage, and `CI` without automated continuous deployment) and real team-coordination lessons learned from leading 6 developers across 9 sprints under SDD (centralized authoring bottleneck across 28 specs and cross-branch integration overhead during parallel sprints).

#### Cross-Cutting Integrity, Accessibility & Traceability Continuity

- **FR-016**: All evaluator-facing copy, headings, labels, badges, diagram captions, table headers, and metadata on the EasyEat case-study page and updated Home card MUST be written in clear, professional English strictly enforcing `EVIDENCE_FIRST`, `OWNERSHIP_FIRST`, `NO_HYPE`, `NO_FAKE_METRICS`, `CI`-only automation labeling, and zero percentages outside the `JaCoCo >= 80%` gate.
- **FR-017**: The EasyEat case-study page and updated Home `Projects` card MUST conform to the portfolio's constitutional dark developer-first visual system and comply with WCAG 2.2 AA accessibility and responsive standards across mobile, tablet, standard desktop, and ultrawide viewports — ensuring compliant text and UI-boundary contrast, non-color-only ownership and status cues, full keyboard operability, visible focus states, logical heading and table semantics, descriptive link labels, comfortable reading measure for narrative prose, local containment for wide tables/diagrams/code excerpts with zero page-level horizontal overflow, reduced-motion respect, and native static operability without requiring client-side scripting.
- **FR-018**: Before closing `SPEC-03B`, `docs/producto/PORTFOLIO_TRACEABILITY.md` MUST be updated to record EasyEat's case-study publication decisions, `Live Demo` reachability verification outcome, and updated Home publication count (`1/9` published, `8/9` unpublished); `README.md` MUST remain accurate with respect to live pages; `Footer` (`Portfolio Status`) MUST preserve its 6 `Currently Available` / 2 `In Development` state; and `About` and `Engineering Profile` MUST remain strictly unmodified (cross-linking deferred to `SPEC-05` and `SPEC-09`).

### Key Entities

- **EasyEat Case Study**: Shareable, Flagship #1 technical deep-dive page derived from the reusable case-study blueprint, documenting all 8 canonical blocks (`F01`–`F06`) for the 6-person, 9-sprint, 28-spec FIUBA GDSI multi-tenant restaurant platform.
- **Subsystem Ownership Row (`F04`)**: Auditable attribution record grouping related specifications within `001`–`028` by functional domain, pairing an evidence-backed action verb (`Led`, `Authored`, `Implemented`, `Collaborated on`, or `Excluded · Team-implemented`) with verifiable scope and zero teammate personal identifiers.
- **Team-Scale SDD Evidence Record (`F03`)**: Structured four-part methodology record (`Specification Flow`, `Team Coordination & Spec Handoff`, `Human-in-the-Loop Corrections`, `Verification Evidence`) tracing EasyEat's `.specify/memory/constitution.md` and 28 specifications (`001`–`028`) to pull-request and `CI` execution.
- **Technical Decision Record**: Standardized `Why / Decision / Trade-off / Result` engineering record capturing real design choices across multi-tenancy, Mercado Pago checkout/webhooks, and KDS/counter operational coordination.
- **Conditional External Link Set (`F02`)**: Synchronized external action inventory shared consistently between the EasyEat case-study action bar and the Home `Projects` featured card (`GitHub` mandatory, `Live Demo` conditional on verified active reachability, `Video Walkthrough` omitted).

### Scope Boundaries (Out of Scope)

- Authoring or publishing any other individual case study (`RoomRTC` and `Engineering Portfolio` are scoped to `SPEC-04`; `PSA & PMTool` and `Balatro Clone` to `SPEC-06`; `Balatro Web`, `API-CRUD`, `Real-Time Chat`, and `Sokoban` to `SPEC-07`).
- Adding links from `About` pillars or the `About` SDD/AI block to EasyEat or any other case study (scoped to `SPEC-05` / `US-R2-05`).
- Modifying `Engineering Profile` (including adding `Testcontainers` or domain-to-project cross-links — scoped to `SPEC-09` / `US-R3-07`).
- Building pending User Story Map sections (`Engineering Practices`, `Algorithms & Data Structures`, `Global Nav`) or generating social preview imagery (`MIS-03`, scoped to Release 4).
- Documenting unmerged EasyEat work beyond specs `001`–`028` (such as branch `029`), publishing teammates' personal names, inventing metrics or percentages outside `JaCoCo >= 80%`, or embedding a `Video Walkthrough` without a verified video.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of test evaluators (`R01`, `R02`, `R03`) inspecting EasyEat's `Ownership Matrix` (`F04`) distinguish Valentino's Scrum/SDD leadership, authorship of all 28 Spec Kit specs (`001`–`028`), per-member coordination, and personally implemented subsystems from teammate-implemented subsystems (`004`, `007`, `009`, `010`, `012`, `015`, `016`, `020`, `021`, `022`) within 60 seconds, with 0 evaluators confusing teammate-implemented features for Valentino's solo implementation and 0 teammates' personal names exposed.
- **SC-002**: 100% of technical evaluators (`R02`, `R03`) reviewing EasyEat's `AI/SDD Process` (`F03`), `Technical Deep Dive & Decisions`, and `Testing & Debugging` (`F05`) verify traceable evidence of `.specify/memory/constitution.md`, 28 specs (`001`–`028`), human-in-the-loop corrections, multi-tenant/payments-webhooks/KDS-counter architectural decisions, and the GitHub Actions `CI` gate (`JaCoCo >= 80%` `BUNDLE` `LINE`/`INSTRUCTION` + Testcontainers + Vitest/lint/build) with 0 `CI/CD` mislabelings, 0 fabricated debugging narratives, and 0 unrequested percentages outside `>= 80%`.
- **SC-003**: 100% of navigation flows between Home `Projects` and the EasyEat case study succeed cleanly: activating EasyEat's featured #1 Home card or detail CTA opens EasyEat's shareable URL, activating `GitHub` or (when present) `Live Demo` on that card opens exclusively the external destination with 0 double-navigation incidents, and all 8 remaining unpublished project cards remain non-navigable with 0 broken links and 0 `404` responses.
- **SC-004**: 100% of exposed external links on both the EasyEat case-study page and Home featured card (`GitHub` mandatory; `Live Demo` strictly conditional on active `HTTP 2xx`/`3xx` verification after Render cold-start retry) resolve cleanly with 0 dead links, 0 `404` responses, 0 mismatches between Home and the case study, and 0 absent-artifact stubs (`Video Walkthrough` cleanly omitted).
- **SC-005**: 100% of test evaluators locate all 8 canonical blocks via the in-page section index, return to Home `Projects` via top and bottom return controls, jump directly to Home `Contact` from the closing footer, and identify concrete system limitations and 6-person team SDD lessons in `F06` within 60 seconds, with 0 hype adjectives or unsubstantiated claims found during editorial audit.
- **SC-006**: A full accessibility and responsive verification across mobile, tablet, standard desktop, and ultrawide viewports records 0 page-level horizontal overflow defects (including inside the `Ownership Matrix` table, technical diagrams, and code/spec excerpts), 0 WCAG 2.2 AA contrast or keyboard-navigation failures, 0 console/runtime errors, and 100% operability without client-side scripting.
- **SC-007**: 100% of governance records (`docs/producto/PORTFOLIO_TRACEABILITY.md`, `Footer` `Portfolio Status` at 6/2, untouched `About` and `Engineering Profile`, and `README.md`) match the live post-`SPEC-03B` state (`1/9` published, `8/9` unpublished) with 0 cross-document discrepancies.

## Assumptions

- **Blocking Prerequisite (`SPEC-03` Implementation)**: `003-projects-case-studies` (`SPEC-03`) is fully specified, planned, and broken into tasks on branch `003-projects-case-studies` (with Constitution `v1.2.0` alignment merged into this branch), but its website implementation has not yet been executed. Implementing `SPEC-03B` is strictly blocked until `SPEC-03` delivers the live Home `Projects` section and the reusable case-study page template.
- **Verified Factual Evidence Baseline**: Every EasyEat domain fact, specification range (`001`–`028`), authorship split, constitutional governance rule (`v2.1.1`), and `CI`/JaCoCo configuration in this specification is verified directly against `docs/producto/evidencia-y-reglas.md` (Section 3.1), `docs/producto/backlog-producto.md` (`US-R2-06`), `.specify/memory/constitution.md` (`v1.2.0`), and direct owner-authorized inspection of `https://github.com/ValentinoCarmonaS/G12---GDSI` (`2026-12-15`).
- **Scope Freeze to Merged `main` (`001`–`028`)**: EasyEat's published case study reflects strictly the 28 merged specifications (`001`–`028`) on `main` across 9 weekly sprints; any subsequent unmerged branch work (such as `029`) is intentionally excluded to maintain exact consistency with verified product documentation and Constitution `v1.2.0`.
- **Implementation & Visual Planning Boundary**: This specification remains strictly agnostic to portfolio markup, file paths, styling tokens, selectors, and scripting mechanisms. Concrete visual asset creation (such as structured architecture and SDD workflow diagrams), page composition, and verification steps will be planned during `/speckit-plan` using the reusable template established in `SPEC-03`.
- **Language Policy**: Consistent with `specs/001-*`, `specs/002-*`, and `specs/003-*` and explicit product-owner direction, Spec Kit artifacts under `specs/` and all evaluator-facing website copy are authored in clear, professional English, while internal governance documents under `docs/producto/` remain in neutral professional Spanish.
