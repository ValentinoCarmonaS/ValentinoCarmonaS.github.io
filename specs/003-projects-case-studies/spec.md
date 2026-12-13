# Feature Specification: Projects Showcase Section and Reusable Case-Study Page Template

**Feature Branch**: `N/A (not yet assigned)`

**Feature Directory**: `specs/003-projects-case-studies`

**Source User Stories**: `US-R2-01`, `US-R2-02` (Release R2 · Activity `A03` · New Home section + Reusable case-study page blueprint · Scope: `F01`, `F02`, `F03`, `F04`, `F05`, `F06`)

**Created**: 2026-12-13

**Status**: Draft

**Input**: Functional specification for increment `003` grouping `US-R2-01` (interactive `Projects` summary section on the Home page) and `US-R2-02` (reusable dedicated case-study page template covering `F01`–`F06`), establishing the portfolio's two-layer evaluation architecture (executive summary on Home + shareable technical depth on dedicated project pages) while preserving Release R2 continuity and strict editorial truthfulness.

## Clarifications

### Session 2026-12-13

- Q: The input prompt cites `Editorial Noir` in `US-R2-02 CA-03`, whereas the active portfolio constitution (`v1.1.0`) and product backlog bind all pages to the dark developer-first visual system under WCAG 2.2 AA. Which visual governance should `SPEC-03` follow? → A: Align strictly with the active constitution's dark developer-first visual system and WCAG 2.2 AA accessibility standard, superseding the legacy `Editorial Noir` label.
- Q: `US-R2-01 CA-03` mentions protecting Release 3 projects from 404 errors, yet `SPEC-03` does not author or publish any individual case study (`RoomRTC` and `Engineering Portfolio` are published in `SPEC-04`, and the remaining six in Release 3). How should unpublished case-study protection be scoped? → A: Generalize the anti-404 protection rule to **any project whose dedicated case-study page is not yet published** — covering all 8 projects at the close of `SPEC-03`, narrowing to the 6 Release 3 projects once `SPEC-04` publishes the first two flagship cases, and retiring completely once all 8 cases are published in Release 3.
- Q: How should a project summary card behave when its dedicated case-study page is not yet published? → A: Keep the card non-navigable for case-study opening and display an explicit, truthful status indicator (such as `Case study coming soon`) while keeping direct external links (`GitHub` and, when deployed, `Live Demo`) fully active and clickable, guaranteeing zero broken links and zero 404 errors.
- Q: Should the Home `Projects` section include optional lightweight interactive filters or display all projects immediately in a structured two-tier layout? → A: Display all 8 projects immediately in an unfiltered two-tier hierarchy (`Flagship Case Studies` followed by `Personal Backend Projects`) so time-constrained evaluators scan the entire catalog at a glance without extra clicks.
- Q: What information density should each project summary card display on the Home page? → A: Keep Home strictly as scannable synthesis with 6 compact elements per card: project title, category and collaboration context (`Flagship` / `Personal Backend` + `Individual` / `Team`), a 1–2 sentence factual engineering summary, 3–5 high-signal primary stack tags, direct external links (`GitHub` always; `Live Demo` when deployed), and the case-study action or publication status indicator. All full case-study depth lives exclusively on dedicated project pages.
- Q: Verified GitHub repository and live deployment URLs for 7 of the 8 projects are not yet stored in repository product docs (only `Engineering Portfolio` is recorded). How should `SPEC-03` govern external URL verification? → A: Define the verified 8-project catalog in `SPEC-03` without inventing any URL, and enforce a mandatory precondition requiring Valentino to supply and verify all real GitHub repository and live deployment URLs during planning (`/speckit-plan`) before implementation starts.
- Q: How should the `Ownership Matrix` (`F04`) block behave in the reusable case-study template for 100% individual projects versus team projects? → A: Team projects render the full ownership matrix explicitly separating individual actions (`Implemented`, `Contributed to`, `Proposed`, `Diagnosed`) from team deliverables and explicit exclusions; 100% individual projects render a concise, explicit solo-ownership variant in the same predictable position so evaluators never have to guess authorship.
- Q: Should the reusable case-study template include an in-page section index in addition to the return control to `Projects`? → A: Yes. Include an in-page jump index listing only the semantic blocks actually present in that specific case study (omitting absent optional blocks such as `AI/SDD Process`), alongside the direct return control to `Projects`, and support both full-depth Flagship case studies and concise Personal Backend detail pages without filler.
- Q: Since individual case studies are out of scope for `SPEC-03`, how should the reusable case-study template be exposed and verified at the close of `SPEC-03`? → A: Deliver the reusable template as a standalone, directly inspectable reference artifact populated strictly with clearly labeled neutral structural placeholders (zero fabricated project claims or metrics), unlinked from public Home project cards so external visitors never encounter placeholder copy.
- Q: How should `SPEC-03` keep `Footer` (`Portfolio Status`) and repository documentation synchronized with the live site? → A: Place `Projects` immediately after `Engineering Profile` and before `Education`, move `Projects` from `In Development` to `Currently Available` in `Footer` as a navigable section link (matching the live `Footer` behavior: 6 navigable `Currently Available` links and 2 non-interactive `In Development` indicators for `Engineering Practices` and `Algorithms & Data Structures`), leave `About` pillar links deferred to `SPEC-05`, and synchronize `docs/producto/PORTFOLIO_TRACEABILITY.md` (recording the live navigable `Footer` behavior and `SPEC-03` decisions) and `README.md`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Interactive Projects Summary Section on Home (`US-R2-01`) (Priority: P1)

As an evaluator (`R01` Recruiter / Talent Acquisition, `R02` Technical Evaluator, or `R03` Hiring Decision-Maker), I want to inspect all of Valentino's projects during my scroll through the Home page in a clear, scannable, visually disciplined summary view — distinguishing flagship case studies from personal backend projects and individual work from team work — with immediate direct access to GitHub and live deployments (when available), and intuitive navigation to each dedicated case-study page once published, so I can grasp the breadth of the portfolio rapidly and jump straight into code, demos, or deep dives without friction.

**Why this priority**: `Projects` is the core evidence hub of the portfolio on the Home page. Recruiters need a 30-second overview of project scope and collaboration context, while technical evaluators need single-click access to repositories and deployments without being forced through intermediate pages.

**Independent Test**: Can be fully tested by opening the Home page on desktop and mobile viewports, navigating to the `Projects` section between `Engineering Profile` and `Education`, verifying all 8 projects appear in two clearly differentiated tiers (`Flagship Case Studies` and `Personal Backend Projects`) with explicit `Individual` / `Team` labels and the 6 compact summary elements, testing every direct `GitHub` and conditional `Live Demo` link for clean independent activation, and verifying that unpublished case studies clearly signal their status with zero broken links or 404 responses (and that published cards navigate cleanly to their dedicated case study without double-navigation conflicts).

**Acceptance Scenarios**:

1. **Given** an evaluator (`R01`, `R02`, or `R03`) scrolls to the `Projects` section on the Home page, **When** they review the project catalog, **Then** all 8 verified projects appear in concise summary form arranged in two unfiltered, visually and textually differentiated tiers:
   - `Flagship Case Studies` (4): `RoomRTC`, `Engineering Portfolio`, `PSA & PMTool`, and `Balatro Clone`;
   - `Personal Backend Projects` (4): `Balatro Web`, `API-CRUD`, `Real-Time Chat`, and `Sokoban`;
   and every card explicitly displays its collaboration context (`Individual` vs. `Team`, noting verified team size where documented), a 1–2 sentence factual summary, and 3–5 high-signal verified stack tags.
2. **Given** a technical evaluator wants to jump directly to source code or a live deployment without opening the full case study, **When** they inspect any project summary card, **Then** they find an active direct link to the project's GitHub repository (on every card) and an active direct link to its live deployment/demo (only when the project is actually deployed), operable independently without blocking or interfering with card-level case-study navigation.
3. **Given** an evaluator wants to explore a project in depth from its summary card, **When** the project's dedicated case-study page is published and they activate the card or its detail call to action, **Then** they navigate directly to that project's dedicated case-study page; **When** the project's dedicated case-study page is not yet published (covering all 8 projects upon closing `SPEC-03`, and the 6 Release 3 projects after `SPEC-04` publishes the first two flagship cases), **Then** the card clearly indicates its unpublished state (for example, `Case study coming soon`) as a non-navigable status indicator so no click produces a broken link or 404 error, while direct `GitHub` and `Live Demo` links remain fully functional.

---

### User Story 2 - Reusable Case-Study Page Template (`US-R2-02`) (Priority: P1)

As an evaluator (`R01`, `R02`, or `R03`), I want every dedicated project deep-dive page to share a predictable, navigable, URL-shareable structure so I can audit the problem, architecture, authorship boundaries, technical decisions, testing and debugging evidence, AI/SDD methodology (only where genuinely applied), video walkthrough, source repository, live deployment, and lessons learned without relearning a new layout for each project.

**Why this priority**: Establishing one canonical, reusable case-study blueprint before authoring the 8 individual case studies (`SPEC-04`, `SPEC-06`, `SPEC-07`) guarantees evaluation consistency, enforces constitutional truthfulness rules (`F03`, `F04`, `F05`, `F06`) by structure, and avoids costly layout rework across releases.

**Independent Test**: Can be independently tested by opening the standalone reference case-study template across desktop and mobile viewports (confirming it is not linked from public Home cards in `SPEC-03`), verifying its shareable URL structure, direct return control to the Home `Projects` section, conditional action bar (`GitHub`, optional `Live Demo`, optional `Video Walkthrough`), dynamic in-page section index, all 8 canonical semantic blocks (`F01`–`F06`) including team vs. individual `Ownership Matrix` variants and optional omission of `AI/SDD Process`, code and diagram legibility, and full WCAG 2.2 AA accessibility and responsive zero-overflow compliance.

**Acceptance Scenarios**:

1. **Given** an evaluator opens any dedicated case-study page built from the reusable template, **When** the page loads, **Then** they immediately have:
   - a unique, shareable page URL suitable for direct bookmarking or forwarding to hiring stakeholders;
   - a prominent, unambiguous return control navigating directly back to the `Projects` section of the Home page;
   - a redundant action bar exposing direct links to the `GitHub` repository (mandatory), `Live Demo` / deployment (rendered only when deployed), and `Video Walkthrough` (rendered only when a real video exists);
   - an in-page section index enabling rapid jumps to each semantic block actually present on that case study.
2. **Given** a case study spans product features `F01` through `F06`, **When** the evaluator reads through the page, **Then** they encounter consistent, predictably ordered semantic blocks supporting both full-depth Flagship case studies and concise Personal Backend pages without filler:
   - `Overview & Context` (project scope, tier, collaboration context, verified stack, and executive summary);
   - `Problem` (real constraints, goals, and technical challenge);
   - `Architecture` (structured technical flow or architecture diagram with clear captioning);
   - `Ownership Matrix` (`F04`: full attribution matrix separating verified individual contributions from team deliverables and explicit exclusions on team projects, or a concise explicit solo-ownership block on 100% individual projects);
   - `Technical Deep Dive & Decisions` (explicitly structured around `Why / Decision / Trade-off / Result`, with dedicated presentation for code excerpts);
   - `AI/SDD Process` (`F03`: strictly optional block conditioned on truthfulness — included only when AI-assisted Spec-Driven Development was genuinely applied, and completely omitted along with its index entry otherwise);
   - `Testing & Debugging` (`F05`: verified test strategy, measured coverage where verified, `CI`-accurate automation labeling, and root-cause debugging sequences);
   - `Lessons Learned & Limitations` (`F06`: candid limitations, mistakes, and concrete improvements).
3. **Given** the portfolio's constitutional dark developer-first visual system, **When** the template is viewed across desktop, tablet, and mobile viewports, **Then** narrative prose maintains comfortable reading measure, code excerpts, ownership tables, and technical diagrams display clear visual hierarchy without page-level horizontal overflow, and every text element, border, status cue, and interactive control satisfies WCAG 2.2 AA contrast and keyboard accessibility.

---

### User Story 3 - Synchronized Portfolio Status and Release R2 Traceability Continuity (Priority: P2)

As an evaluator (`R01`, `R02`, `R03`) or technical reviewer auditing this repository as verifiable SDD evidence (`F03`), once the `Projects` section goes live on the Home page, I expect the Home section sequence, the `Footer` availability map (`Portfolio Status`), and the repository documentation (`PORTFOLIO_TRACEABILITY.md` and `README.md`) to match the real live state of the site with zero contradictions.

**Why this priority**: Keeps the public site and internal SDD governance records 100% synchronized at the first milestone of Release R2, honoring Constitutional Principle VI (continuous traceability) and preserving credibility for reviewers inspecting the repository.

**Independent Test**: Can be independently tested by verifying that `Projects` appears directly after `Engineering Profile` and before `Education` on the Home page, confirming `Footer`'s `Portfolio Status` shows 6 navigable links under `Currently Available` (including `Projects`) and 2 non-interactive items under `In Development` (`Engineering Practices`, `Algorithms & Data Structures`), confirming `About` pillars remain free of premature broken links until `SPEC-05`, and auditing `docs/producto/PORTFOLIO_TRACEABILITY.md` and `README.md` for synchronized records.

**Acceptance Scenarios**:

1. **Given** the `Projects` section is now live on the Home page in Release R2, **When** an evaluator scrolls to `Footer` and inspects `Portfolio Status`, **Then** the eight active User Story Map (USM) sections appear accurately grouped as:
   - `Currently Available` (6 navigable section links): `Hero`, `About / Engineering Identity`, `Engineering Profile`, `Projects`, `Education`, and `Contact`;
   - `In Development` (2 non-interactive status indicators): `Engineering Practices` and `Algorithms & Data Structures`.
2. **Given** `SPEC-03` adds `Projects` and the reusable case-study template while leaving `About` pillar links to `SPEC-05`, **When** repository governance documents are audited before closing `SPEC-03`, **Then** `docs/producto/PORTFOLIO_TRACEABILITY.md` records all design decisions for `Projects` and the case-study template as well as the live navigable `Currently Available` link behavior in `Footer`, `README.md` reflects 6 live sections accurately, and `About` retains zero broken or premature links.

---

### Edge Cases

- **Activating direct external links inside a clickable published project card**: When a published card supports card-wide navigation to its case study, clicking or keyboard-activating its `GitHub` or `Live Demo` link MUST open only that external destination without triggering simultaneous navigation to the case-study page, and MUST NOT rely on nested interactive controls that confuse keyboards or screen readers.
- **Project without a live deployment or without a video walkthrough**: If a project has no verified live deployment/demo, the `Live Demo` action MUST be omitted completely from both its Home summary card and its case-study action bar (never shown as a disabled stub, placeholder link, or dead target). Likewise, if no real video walkthrough exists, the `Video Walkthrough` control MUST be omitted completely from the case-study action bar.
- **Project where AI/SDD (`F03`) was not applied**: For projects without genuine AI-assisted Spec-Driven Development history (such as `RoomRTC`, `PSA & PMTool`, `Balatro Clone`, and historical coursework/personal projects), the `AI/SDD Process` block AND its entry in the in-page section index MUST be completely absent — never rendered as an empty section, "N/A" stub, or retroactive claim.
- **100% individual project vs. team project in `Ownership Matrix` (`F04`)**: For team projects, the ownership block MUST explicitly distinguish individual contributions from team deliverables and excluded subsystems using auditable action verbs. For 100% individual projects, the template MUST display a concise, explicit solo-ownership scope block rather than an awkward empty team-comparison table or silent omission.
- **Interaction with a project whose case study is not yet published**: At the close of `SPEC-03` (all 8 projects) and after `SPEC-04` (the 6 Release 3 projects), attempting to click or inspect the unpublished detail area MUST NOT navigate away, trigger a 404 page, or produce a misleading clickable hover cue; the explicit unpublished status (`Case study coming soon`) remains clearly visible while direct `GitHub` and `Live Demo` links stay fully operable.
- **Reference template isolation during `SPEC-03`**: While `SPEC-03` delivers the standalone reference case-study template with clearly labeled neutral placeholders for verification and downstream reuse, NO public card or link on the Home page may route visitors to that placeholder artifact.
- **Wide code excerpts, diagrams, and ownership tables on narrow/mobile viewports**: Long code lines, multi-column `Ownership Matrix` tables, and detailed architecture diagrams MUST remain contained inside their respective artifact containers (via local horizontal scrolling or responsive scaling) with zero page-level horizontal overflow across mobile, tablet, desktop, and ultrawide screens.
- **Keyboard-only navigation, assistive technology, reduced motion, and no-scripting resilience**: Evaluators navigating exclusively by keyboard or screen reader MUST be able to traverse every project card, distinguish `Flagship` vs. `Personal Backend` and `Individual` vs. `Team` programmatically and textually (never by color alone), activate every direct external link, return control, and in-page index jump with visible focus indicators and descriptive accessible labels, experience smooth degradation under reduced-motion preferences, and use all core navigation natively without requiring client-side scripting.
- **Unverified external URLs gate**: No external GitHub repository URL or live deployment URL may be guessed, invented, or published as a broken link. Implementation of `US-R2-01` cannot be closed until every exposed external link is confirmed by the repository owner and passes live verification with zero 404 responses.

## Requirements *(mandatory)*

### Functional Requirements

#### Home `Projects` Section (`US-R2-01`)

- **FR-001**: The Home page MUST include a dedicated `Projects` section positioned immediately after `Engineering Profile` and before `Education`, preserving exact USM section ordering for all active sections.
- **FR-002**: The `Projects` section MUST present all 8 verified projects from `docs/producto/evidencia-y-reglas.md` immediately visible without interactive filter controls, organized into two clearly separated, visually and textually differentiated tiers:
  - `Flagship Case Studies` (4 projects): `RoomRTC` (`Team · 4`), `Engineering Portfolio` (`Individual`), `PSA & PMTool` (`Team`), and `Balatro Clone` (`Team · 5`);
  - `Personal Backend Projects` (4 projects): `Balatro Web` (`Individual`), `API-CRUD` (`Individual`), `Real-Time Chat` (`Individual`), and `Sokoban` (`Individual`).
- **FR-003**: Visual and textual differentiation between `Flagship Case Studies` and `Personal Backend Projects`, as well as between `Individual` and `Team` collaboration contexts, MUST be unambiguous and MUST NOT rely on color alone.
- **FR-004**: Each project summary card on the Home page MUST remain strictly scannable synthesis containing exactly six concise information components grounded in `docs/producto/evidencia-y-reglas.md`:
  1. project title;
  2. tier/category and explicit collaboration context (`Individual` vs. `Team`, with verified team size only where documented);
  3. a concise 1–2 sentence factual engineering summary describing the problem tackled and verified core outcome;
  4. 3–5 high-signal verified primary stack tags;
  5. direct external action links (`GitHub` mandatory on every card; `Live Demo` included only when the project has a verified active deployment);
  6. case-study access control (active detail call to action when published, or explicit non-navigable status indicator when unpublished).
- **FR-005**: Every direct external link (`GitHub` and, when deployed, `Live Demo`) on a project summary card MUST remain independently activatable by pointer and keyboard without triggering card-level case-study navigation, without nesting interactive elements, and without obscuring or blocking access to the case study.
- **FR-006**: When a project's dedicated case-study page is published, activating either the card surface or its explicit detail call to action MUST navigate intuitively to that project's dedicated case-study page; when a project's dedicated case-study page is not yet published (covering all 8 projects upon closing `SPEC-03`, and the 6 Release 3 projects after `SPEC-04`), the card MUST remain non-navigable for case-study opening and MUST display a clear, truthful unpublished status indicator (such as `Case study coming soon`), preventing any broken link or 404 error.
- **FR-007**: Prior to implementing live cards in `/speckit-plan`, verified external `GitHub` repository URLs for all 8 projects and verified `Live Demo` URLs for all deployed projects MUST be explicitly confirmed by the repository owner and validated as reachable; zero unverified, placeholder, or invented external URLs may be published.

#### Reusable Case-Study Page Template (`US-R2-02`)

- **FR-008**: The reusable case-study template MUST provide each derived project page with its own unique, bookmarkable, and shareable URL suitable for direct distribution to recruiters, technical evaluators, and hiring decision-makers.
- **FR-009**: Every case-study page built from the template MUST expose a clear, prominent return control navigating directly back to the `Projects` section of the Home page without requiring browser-history backtracking.
- **FR-010**: Every case-study page MUST provide a redundant top action bar containing direct access to:
  - `GitHub` repository (mandatory);
  - `Live Demo` / deployment (conditional — displayed strictly when a verified live deployment exists, omitted cleanly otherwise);
  - `Video Walkthrough` (conditional — displayed strictly when a verified video walkthrough exists, omitted cleanly otherwise).
- **FR-011**: Every case-study page MUST include an accessible in-page section index allowing evaluators to jump directly to any semantic block present in that case study; the index MUST reflect only sections actually rendered on that page (automatically excluding omitted optional sections such as `AI/SDD Process`).
- **FR-012**: The reusable template MUST define a predictable, consistent sequence of semantic content blocks covering `F01` through `F06`, supporting both comprehensive `Flagship` depth and concise `Personal Backend` depth without artificial filler:
  1. `Overview & Context` (title, tier and collaboration badges, timeline/context, verified stack summary, and concise technical abstract);
  2. `Problem` (problem statement, real constraints, and goals);
  3. `Architecture` (system/protocol design explanation with dedicated support for structured diagrams or technical flows and informative captions);
  4. `Ownership Matrix` (`F04`);
  5. `Technical Deep Dive & Decisions` (structured around explicit `Why / Decision / Trade-off / Result` entries with dedicated readable presentation for code excerpts);
  6. `AI/SDD Process` (`F03`, strictly optional per truthfulness rule);
  7. `Testing & Debugging` (`F05`, covering automated testing, strictly verified metrics, `CI`-accurate workflow descriptions, and step-by-step root-cause debugging sequences);
  8. `Lessons Learned & Limitations` (`F06`, documenting concrete errors, current solution limits, and grounded next steps).
- **FR-013**: Inside the `Ownership Matrix` (`F04`) block, the template MUST support two explicit structural variants:
  - **Team project variant**: separates verified individual contributions using precise auditable action verbs (`Implemented`, `Contributed to`, `Proposed`, `Diagnosed`, `Collaborated on`) from team-owned deliverables and explicitly documented exclusions;
  - **Individual project variant**: presents a concise, explicit solo-ownership statement confirming 100% individual authorship and end-to-end scope so the `F04` slot remains predictable across every project.
- **FR-014**: The `AI/SDD Process` (`F03`) block MUST be strictly optional and governed by truthfulness: it MUST be included ONLY on projects where AI-assisted Spec-Driven Development with human-in-the-loop supervision was genuinely applied (such as `Engineering Portfolio`), and MUST be omitted entirely — with zero empty placeholder, "N/A" stub, or retroactive attribution — on all other projects.
- **FR-015**: The template MUST provide clear typographic and structural hierarchy for technical artifacts — specifically narrative prose constrained to a comfortable reading measure, code excerpts, structured decision records (`Why / Decision / Trade-off / Result`), ownership tables, and architecture/protocol diagrams — ensuring artifact readability and zero page-level horizontal overflow on both desktop and mobile viewports.
- **FR-016**: For `SPEC-03` delivery and verification, the reusable case-study template MUST be delivered as a standalone, directly verifiable reference artifact populated exclusively with clearly labeled neutral structural placeholders (demonstrating all mandatory blocks, both `Ownership Matrix` variants or guidance, optional `AI/SDD Process`, conditional action links, code excerpt slot, and diagram slot with zero fabricated project claims or metrics), and MUST NOT be linked from public Home project cards until real individual case studies are authored in `SPEC-04`, `SPEC-06`, and `SPEC-07`.

#### Cross-Cutting Continuity, Truthfulness, and Accessibility

- **FR-017**: `Footer`'s `Portfolio Status` map MUST be updated to place `Projects` under `Currently Available` as an active section link alongside the five already-live sections (`Hero`, `About / Engineering Identity`, `Engineering Profile`, `Projects`, `Education`, `Contact` — 6 navigable entries) while keeping `Engineering Practices` and `Algorithms & Data Structures` under `In Development` as non-interactive status indicators (2 entries).
- **FR-018**: Before closing `SPEC-03`, `docs/producto/PORTFOLIO_TRACEABILITY.md` MUST be updated to document all design decisions for `Projects` and the reusable case-study template as well as the live navigable behavior of `Currently Available` entries in `Footer`; `README.md` MUST be updated to reflect the 6 live sections accurately; and `About` MUST remain unmodified with zero premature links to unpublished case studies (scoped to `SPEC-05`).
- **FR-019**: All evaluator-facing copy, labels, headings, statuses, and template structural labels across `Projects`, the reusable case-study template, and the updated `Footer` MUST be authored in clear, precise, professional English strictly adhering to `EVIDENCE_FIRST`, `OWNERSHIP_FIRST`, `NO_HYPE`, `NO_FAKE_METRICS`, `CI`-only automation labeling, and zero retroactive `F03` claims.
- **FR-020**: All sections, summary cards, interactive controls, technical artifacts, tables, and template blocks across both `Projects` and the reusable case-study template MUST align with the portfolio's constitutional dark developer-first visual system and comply with WCAG 2.2 AA accessibility and responsive standards across mobile, tablet, desktop, and ultrawide viewports — guaranteeing compliant text and UI boundary contrast, non-color-only state/tier cues, full keyboard operability, visible focus states, logical reading and heading hierarchy, descriptive link labels, comfortable touch targets, reduced-motion respect, zero horizontal overflow, and native static operability without requiring external dynamic servers or CMS services.

### Key Entities

- **Project Summary Entry**: Scannable representation of one verified project on the Home page encapsulating its canonical title, tier (`Flagship Case Study` or `Personal Backend Project`), collaboration context (`Individual` or `Team` with verified headcount where documented), concise 1–2 sentence factual summary, 3–5 verified stack tags, direct external links (`GitHub`, optional `Live Demo`), and case-study publication state.
- **Project Tier & Collaboration Context**: Dual classification separating high-depth flagship case studies from concise personal backend projects and separating solo work (`Individual`) from collaborative work (`Team`) through combined visual and textual cues.
- **Case-Study Publication State**: Binary lifecycle state per project card (`Published` -> navigable card + detail CTA targeting a dedicated shareable URL; `Unpublished` -> non-navigable status indicator such as `Case study coming soon` preventing 404 errors while keeping external links active).
- **Reusable Case-Study Blueprint**: Canonical multi-section page structure shared across all dedicated project pages (`SPEC-04`, `SPEC-06`, `SPEC-07`), comprising a unique shareable URL, Home `Projects` return control, conditional action bar, dynamic in-page section index, and ordered `F01`–`F06` semantic blocks supporting both full and concise depth.
- **Ownership Record (`F04`)**: Structured authorship block distinguishing personal verified contributions (`Implemented`, `Contributed to`, `Proposed`, `Diagnosed`, `Collaborated on`) from team deliverables and explicit exclusions on team projects, or presenting an explicit concise solo-ownership scope on 100% individual projects.
- **Technical Decision Record**: Standardized deep-dive unit within a case study capturing `Why` (problem/constraint), `Decision` (chosen design), `Trade-off` (cost/alternative accepted), and `Result` (verified outcome).
- **Portfolio Status Map**: Synchronized `Footer` availability inventory projecting the eight active USM Home sections into 6 navigable `Currently Available` entries and 2 non-interactive `In Development` entries.

### Scope Boundaries (Out of Scope)

- Authoring, editing, or publishing the detailed editorial content of any individual case study (`RoomRTC` and `Engineering Portfolio` are scoped to `SPEC-04`; `PSA & PMTool` and `Balatro Clone` to `SPEC-06`; `Balatro Web`, `API-CRUD`, `Real-Time Chat`, and `Sokoban` to `SPEC-07`).
- Linking `About` engineering pillars or `Engineering Profile` domains to project cards or case-study pages (scoped to `SPEC-05` / `US-R2-05` and `SPEC-09` / `US-R3-07`).
- Building pending USM sections (`Engineering Practices`, `Algorithms & Data Structures`, `Global Nav`) or generating social preview imagery (`MIS-03`, scoped to Release 4).
- Adding interactive filtering, search, or sorting controls to the Home `Projects` section (intentionally excluded so all 8 projects remain scannable in a single pass).
- Integrating dynamic backend servers, external CMS platforms, databases, or client-side routing applications.
- Inventing external repository URLs, live deployment links, video walkthroughs, unmeasured metrics, hype adjectives, or retroactive `F03` AI/SDD claims.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of test evaluators (`R01`, `R02`, `R03`) scanning the Home `Projects` section identify all 8 projects, distinguish `Flagship Case Studies` from `Personal Backend Projects`, and distinguish `Individual` from `Team` projects within 30 seconds, with 0 evaluators confusing a team project for solo authorship or missing any of the 8 catalog entries.
- **SC-002**: 100% of project summary cards expose an active, reachable `GitHub` link, and 100% of deployed projects expose an active, reachable `Live Demo` link (with 0 dead or placeholder demo controls on non-deployed projects); in every interactive test on published cards, activating a direct external link opens exclusively that external destination with 0 double-navigation incidents.
- **SC-003**: Across all projects whose dedicated case-study page is not yet published (8 of 8 upon closing `SPEC-03`; 6 of 8 after `SPEC-04`), 100% display an explicit non-navigable unpublished status cue, yielding 0 broken internal links and 0 `404` responses across the entire live site.
- **SC-004**: 100% of test evaluators inspecting the standalone reference case-study template locate the return-to-`Projects` control, the conditional action bar (`GitHub`, conditional `Live Demo`, conditional `Video Walkthrough`), the in-page section index, and all 8 canonical semantic blocks (`Overview & Context`, `Problem`, `Architecture`, `Ownership Matrix`, `Technical Deep Dive & Decisions`, optional `AI/SDD Process`, `Testing & Debugging`, `Lessons Learned & Limitations`) in predictable order within 60 seconds, with 0 evaluators encountering fabricated project claims or broken placeholder links from the Home page.
- **SC-005**: Verifying template adaptability confirms 100% structural support for: (a) omitting `AI/SDD Process` (`F03`) and its index entry cleanly with zero residual stubs on non-SDD projects, (b) switching `Ownership Matrix` (`F04`) cleanly between team attribution and concise 100% solo ownership, (c) omitting absent `Live Demo` or `Video Walkthrough` actions cleanly, and (d) rendering both comprehensive Flagship depth and concise Personal Backend depth without filler.
- **SC-006**: 100% of `Footer`'s `Portfolio Status` entries match the `SPEC-03` end state (6 navigable links under `Currently Available` including `Projects`, and 2 non-interactive entries under `In Development`), and 100% of section-status and design-decision records align across the live site, `docs/producto/PORTFOLIO_TRACEABILITY.md`, and `README.md`.
- **SC-007**: A full accessibility, responsiveness, and editorial integrity audit across mobile, tablet, standard desktop, and ultrawide viewports on both `Projects` and the reference case-study template records 0 page-level horizontal overflow defects (including inside long code excerpts, ownership tables, and diagrams), 0 WCAG 2.2 AA contrast or keyboard-navigation failures, 0 broken links, 0 runtime errors, and 0 truthfulness, ownership, or hype violations.

## Assumptions

- **Prerequisite Closure (`SPEC-01` & `SPEC-02`)**: Release R1 (`001-realign-portfolio-vision` and `002-profile-education-contact`) is closed and live, providing `Hero`, `About`, `Engineering Profile`, `Education`, `Contact`, and `Footer` under the active dark developer-first visual system.
- **Verified Project Catalog Source**: The 8 project identities, tier assignments, collaboration contexts, and factual boundaries are strictly grounded in `docs/producto/evidencia-y-reglas.md`, `docs/producto/usm-producto.md`, `docs/producto/backlog-producto.md`, and explicit product-owner clarifications from Session `2026-12-13`.
- **Mandatory External URL Verification Gate**: Because verified external GitHub repository URLs and live deployment URLs for the 7 projects beyond `Engineering Portfolio` are not yet recorded in repository docs (and GitHub verification tooling was unavailable during this specification session), Valentino will supply or confirm all real repository and live deployment URLs during `/speckit-plan` prior to implementation. No URL is invented in this specification.
- **Visual System Governance Alignment**: Consistent with `.specify/memory/constitution.md` (`v1.1.0`, Principle V), all visual presentation conforms to the portfolio's active dark developer-first visual system under WCAG 2.2 AA, superseding the legacy `Editorial Noir` phrasing present in the original prompt text.
- **Implementation & Layout Planning Boundary**: This specification remains strictly agnostic to markup, styling primitives, code file paths, and client-side mechanisms. Concrete visual layout, modular structure, artifact styling, and accessibility implementation details will be designed and verified during `/speckit-plan`.
- **Language Policy**: All evaluator-facing website copy and Spec Kit artifacts under `specs/` are authored in clear, professional English per explicit product-owner direction, while internal product documents under `docs/producto/` remain in neutral professional Spanish.
