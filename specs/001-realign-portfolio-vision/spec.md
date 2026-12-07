# Feature Specification: Realign Hero, About, and Footer to the new Product Vision

**Feature Branch**: `001-realign-portfolio-vision`

**Feature Directory**: `specs/001-realign-portfolio-vision`

**Source User Story**: `US-R1-01` (Release R1 · Activity A01 · Expansion of existing · Scope: Product Vision, `F03`)

**Created**: 2026-12-07

**Status**: Approved

**Input**: Functional description for `US-R1-01` — Realign `Hero`, `About`, and `Footer` to the new Product Vision for professional profile evaluators (`R01`, `R02`, `R03`).

## Clarifications

### Session 2026-12-07

- Q: How should applied agentic AI/SDD practice and integrated technical interests be structured inside `About` relative to the current layout? → A: Retain the dedicated sub-block below the three engineering pillars reframed from exploratory status to applied AI/SDD methodological practice and integrated technical focus, and align the `About` opening narrative to include AI-assisted development under SDD.
- Q: Should `Currently Available` items in `Footer`'s `Portfolio Status` remain non-interactive status indicators or become navigable in-page links? → A: Keep all `Portfolio Status` entries as non-interactive, read-only status indicators consistent with the current site, reserving section-to-section navigation for `Global Nav` in Release 4.
- Q: Is remediating existing readability contrast and accessible document structure across `Hero`, `About`, and `Footer` to satisfy WCAG 2.2 AA included in `SPEC-01`, rather than excluded by the no-graphical-redesign boundary? → A: Yes; minimal contrast and accessibility compliance remediations required to satisfy WCAG 2.2 AA across `Hero`, `About`, and `Footer` are explicitly required within `SPEC-01` as compliance work, not graphical redesign.
- Q: Should synchronizing the repository `README.md` with the realigned positioning, active USM section list, and single-CV `MIS-01` state be included in `SPEC-01` alongside `PORTFOLIO_TRACEABILITY.md`? → A: Yes; `README.md` MUST be updated within `SPEC-01` alongside `PORTFOLIO_TRACEABILITY.md` so repository-level documentation remains fully consistent with the active site and stored documents.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - First Impression and Professional Positioning in Hero (Priority: P1)

As a professional profile evaluator (`R01` Recruiter / Talent Acquisition, `R02` Technical Evaluator, or `R03` Hiring Decision-Maker), upon landing on the portfolio home page I need to immediately identify Valentino's current positioning — Backend Software Engineering and AI-assisted development under Spec-Driven Development (SDD) — along with his real academic status and direct evaluation/contact entry points, so I can understand what profile I am evaluating in under 30 seconds without outdated information.

**Why this priority**: This is the mandatory entry point for all three evaluator roles. If the first screen fails to accurately communicate current positioning and key access links, evaluators may discard the profile within seconds or form an outdated impression.

**Independent Test**: Can be fully tested by opening the portfolio home page on desktop and mobile viewports, performing a timed scan of the opening presentation section (`Hero`), and verifying the visible page title/summary along with each direct access control (GitHub, LinkedIn, Email, and Download CV).

**Acceptance Scenarios**:

1. **Given** an evaluator (`R01`, `R02`, or `R03`) opens the portfolio home page, **When** they read the opening presentation section (`Hero`), **Then** within 30 seconds they identify:
   - the professional's full name (Valentino Carmona);
   - his primary professional focus on Backend Software Engineering and AI-assisted development under Spec-Driven Development (SDD);
   - his current academic status as an undergraduate Computer Engineering student in progress at FIUBA/UBA, without claiming graduation or formal corporate employment history;
   - clearly labeled, functional direct access to GitHub, LinkedIn, Email, and CV download.
2. **Given** an evaluator views the browser tab title or shares the portfolio link, **When** they review the visible page title and summary description of the home page, **Then** both consistently reflect the realigned positioning (Backend Software Engineering and AI-assisted development under SDD), without stale messaging or unsupported hype.
3. **Given** the portfolio targets international technical evaluation and daily professional English usage, **When** the evaluator reads all visible text and labels in `Hero`, **Then** every user-facing copy element is written in clear, precise, professional English free of exaggeration.

---

### User Story 2 - Applied AI/SDD Practice and Integrated Technical Interests in About (Priority: P1)

As an evaluator (`R01`, `R02`, or `R03`), when reading the `About` section I need to confirm that Spec-Driven Development (SDD) and agentic AI are part of Valentino's applied methodological practice with human supervision — rather than passive exploration — and find his technical interests seamlessly integrated in one cohesive section without relying on a standalone `Interests` section.

**Why this priority**: This differentiates the profile from candidates who merely list trends or practice *vibe coding*, substantiating the `Product Vision` value proposition and `F03` traceability without fragmenting the profile narrative.

**Independent Test**: Can be independently tested by reading the `About` section from start to finish, verifying the complete removal of exploratory wording around AI/SDD, the integrated presentation of technical interests, and the absence of any standalone `Interests` section.

**Acceptance Scenarios**:

1. **Given** the `About` section presents the candidate's engineering approach and technical interests, **When** the evaluator reads through it, **Then** Spec-Driven Development (SDD) and agentic AI appear explicitly as an applied methodological practice under human supervision, removing any label or phrasing suggesting merely exploratory status (such as "Currently exploring" or equivalents).
2. **Given** the profile consolidates its technical areas of interest within its engineering narrative, **When** the evaluator completes reading `About`, **Then** all technical interests (software design, systems, protocols, concurrency, state, agentic AI, and SDD) are integrated within that block, eliminating the need for and existence of a separate section titled `Interests`.
3. **Given** the three engineering pillars (`Understand`, `Design`, `Go Deep`) and personal identity close already belong to `About`, **When** the evaluator reviews them, **Then** they remain consistent with verifiable profile evidence, without broken links to unpublished case-study pages (whose linking is scoped to a later iteration) and without retroactively attributing SDD/AI to projects where it was not applied.

---

### User Story 3 - Up-to-Date Section Map in Footer and Positioning Consistency (Priority: P2)

As an evaluator (`R01`, `R02`, or `R03`), upon reaching the site footer (`Footer`) I need to see a `Portfolio Status` map that accurately reflects the active sections of the current User Story Map (USM) alongside a professional identity subtitle consistent with `Hero`, so I can tell which sections are currently live and which are in development without seeing duplicates or deprecated sections.

**Why this priority**: Preserves credibility and end-to-end structural consistency across incremental releases, preventing contradictions between the publicly displayed site map and the active product architecture.

**Independent Test**: Can be independently tested by scrolling directly to `Footer` and comparing every item in `Portfolio Status`, the identity positioning subtitle, and contact links against the active USM sections and `CA-03`.

**Acceptance Scenarios**:

1. **Given** the portfolio section map has been streamlined according to the new User Story Map (USM), **When** the evaluator inspects the `Portfolio Status` block in `Footer`, **Then** they see exclusively the eight active content sections grouped by their real status:
   - under `Currently Available`: `Hero` and `About / Engineering Identity`;
   - under `In Development`: `Engineering Profile`, `Projects`, `Engineering Practices`, `Algorithms & Data Structures`, `Education`, and `Contact`.
2. **Given** the active USM unified project listings and absorbed interests into `About`, **When** the evaluator reviews `Portfolio Status`, **Then** there is no duplication between `Selected Projects` and `Personal Backend Projects`, no reference to the deprecated `Interests` section, and no structural chrome elements outside the content map (such as global navigation or the footer itself).
3. **Given** the `Footer` includes a professional identity summary and direct links, **When** the evaluator reviews it, **Then** the professional positioning subtitle matches `Hero` (Backend Software Engineering and AI-assisted development under SDD) and all direct links to GitHub, LinkedIn, Email, and CV download remain fully operational.

---

### User Story 4 - Direct, Consistent, and Traceable CV Download (Priority: P2)

As an evaluator (`R01`, `R02`, or `R03`), when I trigger the `Download CV` action I need to directly download the current CV document available in the documents repository (`docs/`), with consistent behavior across all entry points on the site and exact alignment with the portfolio traceability matrix (`PORTFOLIO_TRACEABILITY.md`).

**Why this priority**: Downloading the CV is a primary action for recruiters and hiring managers. Any mismatch between the user interface, the files actually stored in `docs/`, and the documented `MIS-01` behavior leads to broken downloads or traceability drift.

**Independent Test**: Can be independently tested by activating `Download CV` from both `Hero` and `Footer`, confirming that the downloaded document exists, opens properly, and matches the documented `MIS-01` behavior in `PORTFOLIO_TRACEABILITY.md`.

**Acceptance Scenarios**:

1. **Given** a single current CV file exists in the documents repository (`docs/`), **When** the evaluator triggers `Download CV` from either `Hero` or `Footer`, **Then** a direct download of that single CV document begins immediately without errors, blank screens, or unreachable resources.
2. **Given** the documented status of item `MIS-01` in `PORTFOLIO_TRACEABILITY.md`, **When** the CV download behavior is audited at the close of this specification, **Then** the observable site behavior and the `MIS-01` record in `PORTFOLIO_TRACEABILITY.md` match exactly (direct download of a single current CV file, with no language-selection menu pointing to nonexistent files).

---

### Edge Cases

- **Expectation or search for deprecated sections**: If an evaluator scans the home page or `Footer` looking for `Interests`, `Selected Projects`, or `Personal Backend Projects`, no section, status label, heading, or orphaned reference to those obsolete names may appear anywhere on the page.
- **Rapid scan (<30 seconds) across viewport sizes**: If an evaluator opens the portfolio on a mobile device or compact desktop viewport, all four required `Hero` elements (name, Backend + AI/SDD focus, FIUBA/UBA student status, and GitHub/LinkedIn/Email/CV access controls) must remain readable, accessible, and free of clipping or horizontal overflow.
- **CV file availability and synchronization**: If the CV file in the documents repository (`docs/`) were missing, renamed, or inaccessible, neither entry point (`Hero` nor `Footer`) may expose a broken download; pre-closure verification must confirm successful download of the actual stored file.
- **Email action without a default mail client**: If an evaluator activates the `Email` link on a device without a default mail client configured, no external application launching reflects standard user-environment behavior (documented in `MIS-04`) rather than a portfolio defect, provided the configured destination address is valid.
- **Keyboard and assistive technology operability**: If an evaluator navigates without a pointer (keyboard only) or via a screen reader, they must be able to traverse `Hero`, `About`, and `Footer` in logical order and activate GitHub, LinkedIn, Email, and `Download CV` with clear descriptive labels.
- **Prevention of unverifiable or inflated claims**: No copy updates in `Hero`, `About`, `Footer`, or the page title/summary may introduce unsupported hype adjectives (e.g., "world-class", "production-grade", "senior"), unmeasured metrics, unobtained language certifications, or claims of graduation or formal corporate work history.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The `Hero` section MUST present immediately and comprehensibly in under 30 seconds Valentino Carmona's full name, primary professional focus on Backend Software Engineering and AI-assisted development under Spec-Driven Development (SDD), and in-progress academic status as a Computer Engineering student at FIUBA/UBA.
- **FR-002**: The `Hero` section MUST provide operational, clearly labeled direct access to Valentino's GitHub profile, LinkedIn profile, contact Email, and the `Download CV` action.
- **FR-003**: The home page's visible title and summary description MUST align with the updated `Hero` positioning (Backend Software Engineering and AI-assisted development under SDD), consistent with the new Product Vision.
- **FR-004**: The `About` section MUST align its opening narrative with AI-assisted development under Spec-Driven Development (SDD) and MUST retain the dedicated focus sub-block below its three engineering pillars, reframing it from exploratory status ("Currently exploring", "exploring", or equivalents) to an applied methodological practice under human supervision.
- **FR-005**: The `About` section MUST absorb and integrate the profile's active technical interests (software design, systems, protocols, concurrency, state, agentic AI, and SDD) across its opening narrative and applied-practice sub-block, eliminating the need for and existence of a separate `Interests` section.
- **FR-006**: The `About` section MUST preserve its three engineering pillars (`Understand`, `Design`, `Go Deep`) and personal identity close without introducing links to not-yet-published case-study pages and without retroactively attributing SDD/AI to projects where it was not applied.
- **FR-007**: The `Portfolio Status` block in `Footer` MUST display exclusively the eight active content sections defined in the User Story Map (USM) as non-interactive status indicators: `Hero` and `About / Engineering Identity` under `Currently Available`; and `Engineering Profile`, `Projects`, `Engineering Practices`, `Algorithms & Data Structures`, `Education`, and `Contact` under `In Development`.
- **FR-008**: The `Footer` MUST explicitly remove all references to `Selected Projects`, `Personal Backend Projects`, and `Interests`, and MUST NOT list structural chrome elements outside the content map (such as global navigation or the footer itself) inside `Portfolio Status`.
- **FR-009**: The `Footer` professional identity block MUST consistently reflect the realigned positioning (Backend Software Engineering and AI-assisted development under SDD) and retain fully operational links to GitHub, LinkedIn, Email, and `Download CV`.
- **FR-010**: The `Download CV` action in both `Hero` and `Footer` MUST trigger a direct download of the single current CV file existing and accessible in the documents repository (`docs/`), without presenting selectors for nonexistent versions.
- **FR-011**: The `Download CV` behavior implemented on the site MUST match the updated `MIS-01` record in `PORTFOLIO_TRACEABILITY.md`, and both `PORTFOLIO_TRACEABILITY.md` (covering `Hero`, `About`, `Footer`, and `MIS-01` realignment decisions) and the repository `README.md` (positioning, active USM section list, and current CV documentation) MUST be synchronized before closing this iteration.
- **FR-012**: All user-facing content visible in `Hero`, `About`, `Footer`, and the page title/summary MUST be written in clear, accurate, professional English free of hype, honoring product truthfulness rules (no graduation claims, no fabricated corporate experience, no unmeasured metrics, and no unsupported superlatives).
- **FR-013**: All content and interactive controls in `Hero`, `About`, and `Footer` MUST remain fully readable and operable across desktop and mobile viewports (with zero horizontal overflow), including any contrast or accessible structure remediation required to guarantee complete keyboard navigation, visible focus indication, WCAG 2.2 AA text-to-background contrast across all visible labels and text, and assistive technology compatibility.

### Key Entities

- **Professional Profile Positioning**: Concise, verifiable representation of the candidate's identity, consisting of full name, primary discipline (Backend Software Engineering + AI-assisted development under SDD), in-progress academic status (FIUBA/UBA), applied methodological practice, and integrated technical interests.
- **Portfolio Content Section**: Evaluator-facing functional unit defined by the User Story Map (USM), characterized by its canonical English name and current availability state (`Currently Available` or `In Development`).
- **Portfolio Status Map (`Portfolio Status`)**: Public section inventory displayed in `Footer` projecting exclusively the eight active content sections of the USM, excluding deprecated or duplicated entries.
- **CV Document & Traceability Record (`MIS-01`)**: Single downloadable CV artifact stored in the documents repository (`docs/`), linked to both `Download CV` entry points (`Hero` and `Footer`), whose observable behavior is governed by and audited against `PORTFOLIO_TRACEABILITY.md`.

### Scope Boundaries (Out of Scope)

- Authoring or modifying detailed content for individual projects or dedicated case-study pages.
- Building or altering new sections outside `Hero`, `About`, `Footer`, and the CV download action (`Engineering Profile`, `Projects`, `Engineering Practices`, `Algorithms & Data Structures`, `Education`, `Contact`, or global navigation).
- Linking `About` engineering pillars to dedicated case-study pages (scoped to `US-R2-05`).
- Creating custom social-preview imagery (`MIS-03`, scoped to `US-R4-02`).
- Graphical redesign or visual identity changes beyond the functional content, navigation-structure realignment, WCAG 2.2 AA accessibility/contrast compliance remediations defined in this specification, and the mandatory cross-cutting constitutional visual system alignment noted in `Assumptions`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of test evaluators (`R01`, `R02`, `R03`) identify all four mandatory elements from the first screen (`Hero`) in under 30 seconds: full name, Backend Software Engineering + AI-assisted SDD focus, in-progress Computer Engineering student status at FIUBA/UBA, and all four direct access points (GitHub, LinkedIn, Email, Download CV).
- **SC-002**: 0% of visible copy in `About` contains exploratory phrasing regarding agentic AI or SDD, and 0% of the site contains mentions, headings, or map items referring to a standalone `Interests` section.
- **SC-003**: 100% of items listed in `Footer`'s `Portfolio Status` match the eight active USM content sections one-to-one (2 under `Currently Available` and 6 under `In Development`), with 0 occurrences of `Selected Projects`, `Personal Backend Projects`, or `Interests`.
- **SC-004**: 100% of `Download CV` triggers (`Hero` and `Footer`) successfully complete the download of the current CV file stored in `docs/` (0 missing-resource failures) and match the reconciled `MIS-01` record in `PORTFOLIO_TRACEABILITY.md`.
- **SC-005**: 100% of interactive links and actions in `Hero` and `Footer` (GitHub, LinkedIn, Email, and `Download CV`) function properly via both pointer and keyboard across desktop and mobile viewports, with 0 broken links and 0 visible runtime failures during the session.
- **SC-006**: A full editorial truthfulness audit of all updated copy in `Hero`, `About`, `Footer`, and page title/summary records 0 integrity violations (no unsupported hype, no fabricated metrics, no retroactive SDD claims, and no inaccurate education or employment statements).

## Assumptions

- **Reconciliation of `MIS-01` in `PORTFOLIO_TRACEABILITY.md`**: As of 2026-12-07, `PORTFOLIO_TRACEABILITY.md` describes `MIS-01` as a bilingual dropdown selector pointing to two CV files (English and Spanish), whereas the documents repository (`docs/`) holds a single current CV file. Per confirmed product-owner decision, this specification mandates direct download of that single current CV file and requires reconciling `MIS-01` in `PORTFOLIO_TRACEABILITY.md` before closing this iteration.
- **Cross-Cutting Constitutional Visual System Alignment**: `PORTFOLIO_TRACEABILITY.md` and `evidencia-y-reglas.md` record a pending alignment to the project constitution's visual system for `SPEC-01`. This specification remains 100% agnostic to visual or implementation details; conformance with the constitutional visual system will be evaluated and planned as a cross-cutting constraint during `/speckit-plan` without expanding this specification's functional scope.
- **Language Policy**: All user-facing website copy is authored in clear, professional English per the project constitution. This specification and its validation checklist are authored in English per explicit product-owner direction, while existing product documents under `docs/producto/` remain in neutral professional Spanish.
- **Prerequisite Document Closure**: Phase 0C source artifacts (`definicion-producto.md`, `usm-producto.md`, `backlog-producto.md`, `evidencia-y-reglas.md`, `cronograma-producto.md`, and project constitution v1.0.0) are ratified and act as authoritative inputs for this specification.
- **External Destination Validity**: Valentino's existing external GitHub profile, LinkedIn profile, and contact email address remain active and valid; this specification does not alter those external accounts.
- **Cross-Cutting Quality Gates**: WCAG 2.2 AA accessibility and responsive readability across desktop and mobile viewports apply as mandatory quality gates across all modified sections.
