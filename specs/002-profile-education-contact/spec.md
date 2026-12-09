# Feature Specification: Engineering Profile, Education, and Contact Sections

**Feature Branch**: `002-profile-education-contact`

**Feature Directory**: `specs/002-profile-education-contact`

**Source User Stories**: `US-R1-02`, `US-R1-03`, `US-R1-04` (Release R1 · Activities `A02`, `A06` · New sections · Scope: `F02` evidence foundation, Transparency `Es / No Es / Hace / No Hace`, resolution of `DEP-03`)

**Created**: 2026-12-08

**Status**: Approved

**Input**: Functional specification for increment `002` grouping `US-R1-02` (`Engineering Profile` with domain judgment), `US-R1-03` (`Education` with academic and language transparency), and `US-R1-04` (`Contact` with differential value and static operability), maintaining end-to-end Release R1 continuity with `001-realign-portfolio-vision`.

## Clarifications

### Session 2026-12-08

- Q: Should an extended technical knowledge view (a separate documentation-style page with persistent sidebar navigation for the candidate's broad engineering knowledge base) be built inside `SPEC-02` or deferred? → A: Deferred outside `SPEC-02`. `SPEC-02` delivers strictly the concise, high-signal `Engineering Profile` synthesis on the Home page with zero broken links, while recording the dedicated documentation-layout reference page as a planned future evolution coordinated with the distillation of granular technical notes in Release 3 (`SPEC-08`).
- Q: How should the six `Engineering Profile` domains be prioritized around Backend on the Home page? → A: Use a two-tier Backend-centered hierarchy: a primary Core Backend tier (`Backend & APIs`, `Databases`, `Languages`) followed by a Supporting Depth tier (`Systems & Networking`, `Software Engineering & SDD`, `Tooling & Testing`).
- Q: What content elements should an evaluator read inside each domain block of `Engineering Profile`, and should plain-text project names appear in `SPEC-02`? → A: Three consistent elements per domain in `SPEC-02`: domain title, a concise one-sentence statement of applied engineering judgment, and curated high-signal technologies/practices (explicitly separated into `Project Experience` and `Academic Familiarity` inside `Languages` and `Databases`). Project references and clickable cross-links (including project-level SDD attribution) are intentionally deferred until `Projects` and case studies are built (`US-R3-07`, Release 3).
- Q: What technology inventory should appear in the Home `Engineering Profile` synthesis to balance fast recruiter scanning with technical credibility? → A: Apply a "necessary and sufficient" high-signal filter derived strictly from the verified inventory in `docs/producto/evidencia-y-reglas.md` and the current CV — omitting low-signal or redundant filler (`HTTP/HTTPS`, `Postman`, `Codecov`, `Cucumber`, `Lean Inception`, and duplicated entries) for the Home scan while adding `Spec Kit` under `Tooling & Testing` as verifiable SDD tooling used in this repository.
- Q: What level of academic detail and which languages should appear in `Education`? → A: Display `2022 – Present · In progress` for Computer Engineering at FIUBA/UBA (verifiable start year without a completion percentage to prevent maintenance drift), and list both `Spanish (Native)` and `English` (strictly factual description without any CEFR certification).
- Q: What availability, target roles, modality, preferred channel, and response expectation should `Contact` state? → A: Open to Early Career opportunities (`Intern`, `Junior / Entry-Level`, `New Grad`) in Backend Software Engineering, Software Engineering, and AI-assisted development under SDD; based in Buenos Aires, Argentina (`UTC-3`), open to remote (LATAM and international) as well as hybrid or onsite roles in Buenos Aires; Email preferred for formal hiring processes and LinkedIn for quick initial outreach; typical response within 24 to 48 business hours.
- Q: Which native interactive contact controls should `Contact` provide, and what should be excluded? → A: Provide one-click quick copy of `valencarmoon@gmail.com` with visible confirmation (and manual fallback), a direct Email link, and a direct LinkedIn link. Exclude the candidate's personal phone number, exclude contact forms, and avoid redundantly repeating GitHub and `Download CV` links already exposed in `Hero` and `Footer`.
- Q: Should `SPEC-02` also synchronize `docs/producto/evidencia-y-reglas.md` to record `Spec Kit` in the master verified technical inventory? → A: Yes. Before closing `SPEC-02`, add `Spec Kit` under `Tooling & Testing` in `docs/producto/evidencia-y-reglas.md` (preserving the rest of its master inventory intact for future case studies and the deferred extended Documentation UI) alongside updating `docs/producto/PORTFOLIO_TRACEABILITY.md` and `README.md`.
- Q: After an evaluator activates the quick-copy email action in `Contact`, how should the confirmation state behave over time? → A: Display immediate confirmation feedback (e.g., "Email copied") and automatically reset to the default action state after approximately 2.5 seconds, restarting the reset timer cleanly on rapid repeated activations.
- Q: How should manual-copy fallback and JavaScript-disabled environments behave for the quick-copy email control in `Contact`? → A: Keep manual-copy fallback guidance persistent until the next user activation (or page reload) so keyboard and assistive-technology users are not rushed while copying manually; auto-reset applies only to the `copied` confirmation state (`~2.5s`). When JavaScript is unavailable, keep the quick-copy button hidden by default (true progressive enhancement with zero dead controls) while the visible email address, direct Email link, and LinkedIn link remain fully operational.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Engineering Profile with Domain Judgment (`US-R1-02`) (Priority: P1)

As a recruiter, technical evaluator, or hiring decision-maker (`R01`, `R02`, `R03`), I want to review Valentino's technical profile organized around Backend with an explicit distinction between hands-on project experience and academic familiarity, accompanied by a concise statement of engineering judgment per domain, so I can evaluate his real stack quickly without sifting through a flat keyword list or misleading proficiency bars.

**Why this priority**: Evaluators need to validate stack fit and engineering judgment immediately after reading `Hero` and `About`. A curated, Backend-centered synthesis filters out noise during rapid screening while establishing honest technical credibility for deeper evaluation.

**Independent Test**: Can be fully tested by opening the Home page on desktop and mobile viewports, reading the `Engineering Profile` section from top to bottom, verifying the two-tier six-domain Backend hierarchy, confirming the visual and textual separation of practical vs. academic items in `Languages` and `Databases`, verifying the presence of a domain judgment line in every domain, and confirming the complete absence of skill bars, percentages, arbitrary ratings, or premature project links.

**Acceptance Scenarios**:

1. **Given** an evaluator (`R01`, `R02`, or `R03`) consults the `Engineering Profile` section, **When** they inspect the technical groupings, **Then** they find six clear categories structured in a two-tier Backend-centered hierarchy:
   - Primary Core Backend tier: `Backend & APIs`, `Databases`, and `Languages`;
   - Supporting Depth tier: `Systems & Networking`, `Software Engineering & SDD`, and `Tooling & Testing`.
2. **Given** some technologies have been applied in real projects while others were encountered only in academic coursework (`Go`, `C/C++`, `Smalltalk`, `Assembly`, `Neo4j`, `Cassandra`), **When** the evaluator inspects `Languages` and `Databases`, **Then** both categories visually and textually separate `Project Experience` from `Academic Familiarity` so academic technologies are never presented as strong practical experience.
3. **Given** the portfolio eliminates hype and decorative proficiency meters, **When** the evaluator views `Engineering Profile`, **Then** there are zero percentage bars, numeric scales, or arbitrary proficiency levels, and every domain presents a concise synthesis of the applied engineering judgment (with zero premature project citations or broken links to unpublished case-study pages).

---

### User Story 2 - Education with Academic and Language Transparency (`US-R1-03`) (Priority: P1)

As a recruiter or hiring decision-maker (`R01`, `R03`), I want to see Valentino's real academic status at FIUBA/UBA, a concise summary of his engineering foundations, and an honest, fact-based account of his language proficiency, so I can evaluate his achievements accurately within an Early Career stage without ambiguity or exaggeration.

**Why this priority**: Early-career hiring decisions depend heavily on trust and accurate stage calibration. Clear disclosure of in-progress university status and real-world English usage prevents misunderstandings during screening and interviews.

**Independent Test**: Can be independently tested by navigating to the `Education` section, verifying the degree, institution, and explicit in-progress status (`2022 – Present · In progress`), checking the concise foundation synthesis (confirming no exhaustive subject list or misplaced LeetCode feed), and auditing the `Languages` block (`Spanish (Native)` and factual `English` usage with zero CEFR claims).

**Acceptance Scenarios**:

1. **Given** an evaluator (`R01` or `R03`) consults the `Education` section, **When** they review university education, **Then** they clearly identify the degree (`Computer Engineering`), the institution (`FIUBA / UBA`, Faculty of Engineering, University of Buenos Aires), and the explicit in-progress status (`2022 – Present · In progress`) without presenting the candidate as graduated, without displaying a volatile completion percentage, and without claiming nonexistent corporate work history.
2. **Given** the candidate has never taken an official international English certification exam, **When** the evaluator inspects languages in `Education`, **Then** they find `Spanish (Native)` and an honest, fact-based description of `English` (daily technical reading and audiovisual consumption without subtitles, daily programming in English, and functional writing and conversation in active practice) without claiming any official CEFR level or unobtained certification.
3. **Given** the portfolio avoids summarizing university curricula, **When** the evaluator reads the formative focus at FIUBA, **Then** they find a concise synthesis of core foundations (software design, algorithms and data structures / ADTs, databases, systems, and software engineering) rather than an exhaustive list of courses.

---

### User Story 3 - Contact with Differential Value and Static Operability (`US-R1-04`) (Priority: P2)

As a recruiter or hiring decision-maker (`R01`, `R03`), I want to find clear availability details, target roles, preferred communication channel, and response expectations at the end of the page — rather than an empty duplicate of the `Hero` links — so I know immediately whether Valentino fits our open role and how to move forward.

**Why this priority**: Converting evaluator interest into an interview requires actionable logistics at the bottom of the portfolio while resolving `DEP-03` cleanly without pretending to support a backend contact form.

**Independent Test**: Can be independently tested by navigating to the `Contact` section, confirming all four differential value elements (availability status, target roles and modality, preferred channel, and response expectation), testing the quick-copy email control (confirming visible and accessible feedback), verifying the direct Email and LinkedIn links, and confirming the absence of a personal phone number, broken controls, or contact forms.

**Acceptance Scenarios**:

1. **Given** Email and LinkedIn links already appear in `Hero` and `Footer`, **When** an evaluator reaches the `Contact` section, **Then** they find concrete additional value:
   - availability status for Early Career opportunities;
   - target roles (`Intern`, `Junior / Entry-Level`, `New Grad` in Backend Software Engineering, Software Engineering, and AI-assisted development under SDD) and location/work modality (`Buenos Aires, Argentina · UTC-3`, open to remote LATAM/international as well as hybrid or onsite in Buenos Aires);
   - preferred contact channel (`Email` preferred for formal hiring processes; `LinkedIn` for quick initial outreach);
   - realistic response expectation (typically within 24 to 48 business hours).
2. **Given** the portfolio is a static website without server-side form processing, **When** the evaluator interacts with `Contact` controls, **Then** every control operates natively — direct Email link, direct LinkedIn link, plainly displayed email address (`valencarmoon@gmail.com`), and one-click quick copy of the email address with visible confirmation — without relying on a nonexistent backend, third-party form service, or broken controls, and without exposing the candidate's personal phone number.

---

### User Story 4 - Synchronized Portfolio Status and Traceability Continuity (Priority: P2)

As a professional profile evaluator (`R01`, `R02`, `R03`) or repository reviewer, after `Engineering Profile`, `Education`, and `Contact` go live in Release R1, I expect the `Footer` section map (`Portfolio Status`) and repository documentation to accurately reflect all five live sections and three remaining in-development sections so there is no contradiction between what is visible on the site and what is reported as available.

**Why this priority**: Preserves cross-section credibility established in `001-realign-portfolio-vision` (`SPEC-01`) and enforces Constitutional Principle VI (continuous traceability) at the close of Release R1.

**Independent Test**: Can be independently tested by inspecting the `Footer`'s `Portfolio Status` map after scrolling past `Contact` (verifying 5 `Currently Available` and 3 `In Development` non-interactive indicators) and auditing `PORTFOLIO_TRACEABILITY.md` and `README.md` for synchronized section states and `DEP-03` resolution.

**Acceptance Scenarios**:

1. **Given** `Engineering Profile`, `Education`, and `Contact` are now live on the Home page, **When** an evaluator inspects `Portfolio Status` in `Footer`, **Then** the eight active User Story Map (USM) sections appear accurately grouped as non-interactive, read-only status indicators:
   - under `Currently Available` (5 sections): `Hero`, `About / Engineering Identity`, `Engineering Profile`, `Education`, and `Contact`;
   - under `In Development` (3 sections): `Projects`, `Engineering Practices`, and `Algorithms & Data Structures`.
2. **Given** `DEP-03` was tracked as pending until `Contact` was built and `Spec Kit` is now included in `Engineering Profile`, **When** the iteration is audited before closure, **Then** `PORTFOLIO_TRACEABILITY.md` records `DEP-03` as resolved along with the design decisions for `Engineering Profile`, `Education`, `Contact`, and the deferred extended technical documentation view, `docs/producto/evidencia-y-reglas.md` includes `Spec Kit` in the verified `Tooling & Testing` inventory (keeping the remaining master inventory intact), and `README.md` reflects the five live sections accurately.

---

### Edge Cases

- **Quick-copy email without clipboard permission or support**: If an evaluator triggers the quick-copy email control in an environment where automatic clipboard access is blocked, unsupported, or denied, the interface MUST NOT fail silently or throw a visible error; it MUST present clear manual-copy fallback feedback instructing the user to copy the plainly visible email address (`valencarmoon@gmail.com`) manually while keeping the direct Email link operational, and that fallback guidance MUST remain visible until the next user activation (or page reload) rather than timing out while the user is copying.
- **Quick-copy email with JavaScript disabled**: If an evaluator visits the page with JavaScript disabled, the quick-copy control MUST remain hidden by default (zero dead buttons) while the plainly displayed email address (`valencarmoon@gmail.com`), direct Email link, and direct LinkedIn link remain 100% functional.
- **Repeated activation of quick-copy email**: If an evaluator clicks or activates the quick-copy control multiple times in rapid succession, the visible confirmation feedback MUST refresh cleanly and restart its ~2.5-second auto-reset timer without stacking duplicate notifications or leaving the control stuck in an inconsistent state.
- **Email link without a default mail client**: If an evaluator activates the direct Email link on a device with no configured default email application, the absence of an external client window reflects standard environment behavior (documented under `MIS-04`) and is mitigated directly within `Contact` by the plainly displayed address and quick-copy action.
- **Mobile and compact desktop viewports**: Across mobile, tablet, standard desktop, and ultrawide screens, the six `Engineering Profile` domains (including dual-tier `Languages` and `Databases` sub-groups), `Education` content, `Contact` action panel, and updated `Footer` status map MUST render cleanly with zero horizontal overflow, text truncation, or overlapping controls.
- **Keyboard-only and screen-reader navigation**: An evaluator using only a keyboard or assistive technology MUST be able to traverse `Engineering Profile`, `Education`, `Contact`, and `Footer` in logical reading order, distinguish `Project Experience` from `Academic Familiarity` programmatically and textually (not by color alone), activate Email, LinkedIn, and quick-copy controls via keyboard with visible focus indicators, and receive an accessible announcement when the email address is copied (or when manual copy fallback is shown).
- **Editorial truthfulness and link safety**: No copy across the three new sections may introduce percentage bars, arbitrary proficiency labels (e.g., "Expert", "Intermediate", "90%"), unobtained CEFR ratings (e.g., "B2", "C1"), graduation claims, corporate employment claims, `CI/CD` inflation where only `CI` exists, broken links to unpublished Release 2–3 case studies or the deferred extended documentation view, or the candidate's personal phone number.

## Requirements *(mandatory)*

### Functional Requirements

#### Engineering Profile (`US-R1-02`)

- **FR-001**: The `Engineering Profile` section MUST organize technical capabilities into six clearly labeled domains arranged in a two-tier Backend-centered hierarchy: Primary Core Backend (`Backend & APIs`, `Databases`, `Languages`) followed by Supporting Depth (`Systems & Networking`, `Software Engineering & SDD`, `Tooling & Testing`).
- **FR-002**: The `Engineering Profile` section MUST present strictly the curated, high-signal verified technology inventory approved for rapid evaluator scanning — omitting low-signal filler (`HTTP/HTTPS`, `Postman`, `Codecov`, `Cucumber`, `Lean Inception`, and redundant duplicates such as `Java` under `Backend & APIs` or `unit/integration testing` subsumed by `TDD & BDD` and testing tools) — as follows:
  - `Backend & APIs`: `Spring Boot`, `Node.js / Express`, `Flask`, `REST APIs`, `WebSockets / Socket.IO`, `JWT`.
  - `Databases` — `Project Experience`: `PostgreSQL`, `MongoDB`, `SQL`, `Relational & NoSQL Modeling`; `Academic Familiarity`: `Neo4j`, `Cassandra`.
  - `Languages` — `Project Experience`: `Java`, `Python`, `JavaScript`, `Rust`; `Academic Familiarity`: `Go`, `C/C++`, `Smalltalk`, `Assembly`.
  - `Systems & Networking`: `Linux / Unix`, `TCP / UDP`, `Concurrency`, `WebRTC`, `SDP / ICE / STUN / RTP`.
  - `Software Engineering & SDD`: `Spec-Driven Development (SDD · Human-in-the-Loop)`, `Software Architecture & C4 Model`, `OOP / SOLID / GoF Patterns`, `TDD & BDD`, `Requirements Engineering`.
  - `Tooling & Testing`: `Git`, `Docker`, `GitHub Actions (CI)`, `Spec Kit`, `Swagger UI`, `JUnit 5 / JaCoCo`, `Jest / Supertest`, `pytest`.
- **FR-003**: Inside both `Languages` and `Databases`, `Project Experience` and `Academic Familiarity` MUST be differentiated both visually and textually (never relying on color alone), making it unambiguous that academic items (`Go`, `C/C++`, `Smalltalk`, `Assembly`, `Neo4j`, `Cassandra`) represent academic coursework familiarity rather than strong practical project experience.
- **FR-004**: The `Engineering Profile` section MUST NOT display percentage bars, progress meters, star ratings, or arbitrary proficiency levels; every one of the six domains MUST include a concise one-sentence synthesis articulating the candidate's applied engineering judgment in that domain.
- **FR-005**: The `Engineering Profile` section MUST NOT include project evidence citations or links to unpublished case-study pages or unbuilt views in `SPEC-02`; project-level attribution (including where SDD was applied) and navigable case-study links inside `Engineering Profile` are deferred to `US-R3-07` once `Projects` and case studies exist.
- **FR-006**: The `Engineering Profile` section MUST appear immediately after `About / Engineering Identity` in the Home reading sequence and remain concise enough for rapid evaluator scanning, reserving extended technical reference material for future layered depth outside the Home scroll.

#### Education (`US-R1-03`)

- **FR-007**: The `Education` section MUST present Valentino's university formation explicitly as `Computer Engineering` at `FIUBA / UBA` (Faculty of Engineering, University of Buenos Aires) with explicit in-progress status (`2022 – Present · In progress`), without claiming graduation, without showing a degree completion percentage, and without implying formal corporate employment history.
- **FR-008**: The `Education` section MUST summarize the academic focus through a concise synthesis of core engineering foundations (software design, algorithms and data structures / ADTs, databases, systems, and software engineering) instead of an exhaustive list of university courses, and MUST NOT duplicate LeetCode metrics reserved for `Algorithms & Data Structures`.
- **FR-009**: The `Education` section MUST include a transparent `Languages` block presenting `Spanish (Native)` and `English` described strictly through observable facts (daily technical reading and audiovisual consumption without subtitles, daily programming in English, and functional writing and conversation in active practice), with zero claims of official international exams or CEFR certifications.

#### Contact (`US-R1-04` / `DEP-03`)

- **FR-010**: The `Contact` section MUST provide concrete differential value beyond the links already present in `Hero` and `Footer`, explicitly stating:
  - current availability for Early Career opportunities;
  - target roles (`Intern`, `Junior / Entry-Level`, `New Grad` across Backend Software Engineering, Software Engineering, and AI-assisted development under SDD);
  - geographic base and work modality (`Buenos Aires, Argentina · UTC-3`; open to remote LATAM/international roles and hybrid or onsite roles in Buenos Aires);
  - preferred contact channel (`Email` preferred for formal hiring processes; `LinkedIn` for quick initial outreach);
  - realistic response expectation (typically within 24 to 48 business hours).
- **FR-011**: The `Contact` section MUST operate natively on a static website without any server-side backend or third-party form submission service, offering a plainly visible contact email address (`valencarmoon@gmail.com`), a progressively enhanced one-click quick-copy email action (hidden by default when JavaScript is unavailable so zero dead controls appear) with immediate visible and assistive-technology-accessible confirmation that automatically resets to its default state after approximately 2.5 seconds (restarting the reset timer cleanly on repeated activations) and persistent manual-copy fallback guidance (remaining visible until the next activation or reload if clipboard access fails), a direct Email link, and a direct LinkedIn link.
- **FR-012**: The `Contact` section MUST NOT expose the candidate's personal phone number, MUST NOT include a contact form, and MUST NOT redundantly duplicate the GitHub profile or `Download CV` controls already provided in `Hero` and `Footer`.
- **FR-013**: The Home page reading sequence for Release R1 MUST place `Education` followed by `Contact` immediately before `Footer`, preserving exact USM section ordering for all implemented sections.

#### Cross-Cutting Continuity, Truthfulness, and Accessibility

- **FR-014**: The `Portfolio Status` map in `Footer` MUST be updated to show five sections under `Currently Available` (`Hero`, `About / Engineering Identity`, `Engineering Profile`, `Education`, `Contact`) and three sections under `In Development` (`Projects`, `Engineering Practices`, `Algorithms & Data Structures`), keeping all entries as non-interactive, read-only status indicators until Release 4 (`Global Nav`).
- **FR-015**: Before closing this iteration, `docs/producto/PORTFOLIO_TRACEABILITY.md` MUST be updated to mark `DEP-03` as resolved, document design decisions for `Engineering Profile`, `Education`, and `Contact`, and record the deferred extended technical documentation view (`Documentation UI with Persistent Sidebar Navigation`); `docs/producto/evidencia-y-reglas.md` MUST be updated to register `Spec Kit` under `Tooling & Testing` while preserving the rest of its master verified inventory; and the repository `README.md` MUST be updated to reflect all five active sections accurately.
- **FR-016**: All evaluator-facing copy across `Engineering Profile`, `Education`, `Contact`, and `Footer` MUST be authored in clear, precise, professional English free of hype, strictly adhering to `EVIDENCE_FIRST`, `NO_HYPE`, `NO_FAKE_METRICS`, `CI`-only automation labeling, and zero retroactive SDD claims.
- **FR-017**: All content and interactive controls in `Engineering Profile`, `Education`, `Contact`, and the updated `Footer` MUST comply with WCAG 2.2 AA accessibility and responsive layout standards across desktop and mobile viewports, ensuring zero horizontal overflow, full keyboard operability, visible focus states, compliant contrast, non-color-only tier differentiation, respect for reduced-motion user preferences, and accessible dynamic feedback for quick-copy actions.

### Key Entities

- **Technical Domain Profile**: Structured capability unit inside `Engineering Profile` containing a canonical domain name, hierarchy tier (`Primary Core Backend` or `Supporting Depth`), concise applied engineering judgment statement, curated verified technology items, and an optional `Academic Familiarity` sub-group (`Languages` and `Databases` only).
- **Skill Tier Classification**: Explicit binary distinction (`Project Experience` vs. `Academic Familiarity`) applied where coursework-only exposure exists, ensuring evaluators separate hands-on project proof from academic exposure.
- **Academic & Language Transparency Record**: Verifiable summary inside `Education` pairing in-progress university formation (`Computer Engineering`, `FIUBA / UBA`, `2022 – Present · In progress`), core foundation synthesis, and factual language proficiency (`Spanish (Native)`, factual `English` usage without CEFR).
- **Evaluator Contact Brief**: Actionable outreach summary inside `Contact` encapsulating Early Career availability, target roles, location/modality, channel preference, response expectation, visible contact email, quick-copy confirmation state, and direct native outreach actions (`Email`, `LinkedIn`).
- **Portfolio Status Map**: Updated read-only inventory in `Footer` projecting the eight USM content sections into 5 `Currently Available` and 3 `In Development`.

### Scope Boundaries (Out of Scope)

- Building pending USM sections (`Projects`, `Engineering Practices`, `Algorithms & Data Structures`).
- Building the extended technical profile / knowledge base page (`Documentation UI with Persistent Sidebar Navigation`), which is recorded as a planned future evolution coordinated with the distillation of granular technical notes in Release 3 (`SPEC-08`).
- Adding project citations or clickable case-study links inside `Engineering Profile` (scoped to `US-R3-07`) and linking `About` pillars to case-study pages (scoped to `US-R2-05` and `US-R3-07`).
- Server-backed contact forms or third-party form and email submission services.
- Global navigation between sections (`Global Nav`, scoped to `US-R4-01`).
- Skill percentage bars, numeric mastery ratings, arbitrary proficiency levels, official CEFR certifications, or publishing the candidate's personal phone number.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of test evaluators (`R01`, `R02`, `R03`) identify Valentino's Backend-centered stack across all six domains and correctly distinguish `Project Experience` from `Academic Familiarity` in `Languages` and `Databases` within 45 seconds of scanning `Engineering Profile`, with 0 evaluators mistaking `Go`, `C/C++`, `Smalltalk`, `Assembly`, `Neo4j`, or `Cassandra` for primary project experience.
- **SC-002**: 100% of `Engineering Profile` domains (6 of 6) include a concise applied engineering judgment statement and the approved curated technology set, while recording 0 percentage bars, 0 numeric skill ratings, and 0 broken links.
- **SC-003**: 100% of test evaluators (`R01`, `R03`) reviewing `Education` accurately identify the in-progress `Computer Engineering` degree at `FIUBA / UBA` (`2022 – Present · In progress`), core engineering foundations without an exhaustive course list, `Spanish (Native)`, and factual `English` usage, with 0 false graduation, corporate-experience, or CEFR certification claims.
- **SC-004**: 100% of test evaluators (`R01`, `R03`) reaching `Contact` identify all four differential value items (Early Career availability, target roles & modality, preferred channel, and 24–48 business-hour response expectation) within 20 seconds, and successfully complete at least one native contact action (quick-copy email with visible confirmation, direct Email link, or direct LinkedIn link) on the first attempt with 0 failed or broken interactions.
- **SC-005**: 100% of quick-copy email activations in clipboard-enabled environments copy `valencarmoon@gmail.com`, display immediate visible and assistive-technology-accessible confirmation feedback, and automatically return cleanly to the default state after approximately 2.5 seconds (including under rapid repeated activations); 100% of activations in clipboard-restricted environments display persistent manual-copy fallback feedback until the next activation or reload with 0 unhandled errors; and with JavaScript disabled, 0 non-functional copy controls are exposed.
- **SC-006**: 100% of `Footer`'s `Portfolio Status` entries match the Release R1 end state one-to-one (5 under `Currently Available`, 3 under `In Development`, 0 interactive links), and 100% of `DEP-03`, `Spec Kit` inventory, and section-status records match across the live site, `docs/producto/PORTFOLIO_TRACEABILITY.md`, `docs/producto/evidencia-y-reglas.md`, and `README.md`.
- **SC-007**: A full accessibility, responsiveness, and editorial integrity audit across desktop and mobile viewports records 0 horizontal overflow defects, 0 WCAG 2.2 AA contrast or keyboard-navigation failures, 0 broken links, 0 personal phone disclosures, and 0 truthfulness/hype violations.

## Assumptions

- **Prerequisite Closure (`SPEC-01`)**: `001-realign-portfolio-vision` (`US-R1-01`) is completed and closed, providing the realigned `Hero`, `About`, `Footer`, and reconciled single-CV `MIS-01` baseline.
- **Verified Content Sources**: All technical domains, project names, academic facts, and contact details are strictly grounded in `docs/producto/evidencia-y-reglas.md`, `docs/valentino_carmona_cv.pdf`, `docs/producto/backlog-producto.md`, and explicit product-owner clarifications from Session `2026-12-08`. `Spec Kit` is verified by the repository's active Spec-Driven Development workflow artifacts.
- **Visual System & UX/UI Planning Boundary**: This specification remains strictly agnostic to visual styling and code implementation. Concrete visual layout and component design for `Engineering Profile`, `Education`, and `Contact` — conforming to the constitutional dark developer-first visual system — will be proposed and validated during `/speckit-plan`.
- **Future Extended Technical Documentation View**: The product owner's concept of a separate documentation-layout page with persistent sidebar navigation to expose granular engineering knowledge is captured as a future enhancement outside `SPEC-02`, aligned with `Archivos Granulares` distillation in Release 3 (`SPEC-08`).
- **Language Policy**: All evaluator-facing website copy and SDD artifacts under `specs/` are authored in clear, professional English per explicit product-owner direction, while internal product documents under `docs/producto/` remain in neutral professional Spanish.
- **External Account Validity**: The existing email address (`valencarmoon@gmail.com`) and LinkedIn profile remain active and valid; this specification does not modify external accounts.
