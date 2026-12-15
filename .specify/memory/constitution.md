<!--
Sync Impact Report
- Version change: 1.1.0 -> 1.2.0 (minor amendment: EasyEat added as #1 Flagship project, F04 ownership boundary for 6-person team, and co-primary verifiable F03 SDD case study alongside this portfolio)
- Modified principles:
  - II. Explicit Authorship and Ownership (added EasyEat 6-person team F04 authorship boundary)
  - III. Spec-Driven Development with Human-in-the-Loop (acknowledged dedicated SPEC-03B increment for EasyEat in Release 2)
- Modified sections:
  - Technical & Content Constraints (updated Auditable F03 Case Studies to include both EasyEat and this portfolio)
- Template & artifact alignment:
  - docs/producto/evidencia-y-reglas.md, usm-producto.md, backlog-producto.md, cronograma-producto.md updated for 9-project catalog (5 Flagship + 4 Personal Backend) and SPEC-03B (US-R2-06)
  - specs/003-projects-case-studies/* synchronized with EasyEat #1 featured Flagship card and 9-project catalog
  - Closed historical specs (specs/001-*, specs/002-*) preserved unmodified as historical SDD records
- Follow-up TODOs / Deferred placeholders: None
-->

# Valentino Carmona Engineering Portfolio Constitution

## Core Principles

### I. Verifiability and Truthfulness (EVIDENCE_FIRST, NO_HYPE, NO_FAKE_METRICS)

- Every material technical claim MUST be backed by verifiable source code, a live repository link, an architecture or protocol diagram, a measured metric, or a concrete technical explanation. Copy MUST favor concrete action statements (e.g., *"I diagnosed X caused by Y and changed Z"* or *"I implemented X using Y to solve Z"*) over unsupported self-assessments.
- Published metrics MUST be strictly verifiable and measured (such as actual test coverage reports, real endpoint counts, documented stakeholder sessions or iterations, and verified LeetCode counts). Unmeasured or fabricated metrics (including performance speedups, user counts, traffic, uptime, or revenue) MUST NOT be published.
- Unsupported hype adjectives—including *"world-class"*, *"production-grade"*, *"highly scalable"*, *"enterprise-grade"*, *"complete"*, *"perfect"*, *"zero technical debt"*, and *"optimal complexity"*—MUST NOT appear on the site.
- English proficiency MUST be stated strictly through observable facts (daily technical reading and audiovisual consumption without subtitles, daily programming in English, and functional writing and conversation in active practice). Unobtained official language exams or CEFR certifications MUST NOT be claimed. Academic status in Computer Engineering at FIUBA/UBA MUST be presented as in progress, without claiming graduation or nonexistent corporate employment history.
- Automated workflows MUST be labeled strictly as `CI` and MUST NOT be inflated to `CI/CD` where automated continuous deployment does not exist.
- AI-assisted Spec-Driven Development evidence (`F03`) MUST NOT be invented or retroactively attributed to projects where it was not genuinely applied.

**Rationale:** Early-career technical evaluation relies on trust under uncertainty. Recruiters, tech leads, and hiring managers rapidly discard inflated profiles, whereas verifiable evidence and factual precision withstand repository audits and technical interviews.

### II. Explicit Authorship and Ownership (OWNERSHIP_FIRST / F04)

- Every team project MUST explicitly separate individual contributions from team deliverables using precise, auditable action verbs (`led`, `authored`, `implemented`, `contributed to`, `proposed`, `diagnosed`, `collaborated on` — strictly backed by direct verifiable repository or artifact evidence, especially for `led` and `authored`) inside a dedicated Ownership Matrix (`F04`).
- Team-wide work MUST NOT be framed or implied as sole individual authorship.
- Project-specific authorship boundaries documented in `docs/producto/evidencia-y-reglas.md` MUST be strictly enforced:
  - **EasyEat (6-person team, FIUBA GDSI, 9 sprints):** Individual ownership covers leading the team and Scrum/SDD workflow, authoring all 28 Spec Kit specifications (`specify`, `clarify`, `plan`, `tasks`, `analyze`, `tasktoissues`) across iterations, coordinating per-member spec execution, and implementing Valentino's own assigned specs across backend/frontend/deployment. Spec implementations authored by the other five teammates MUST NOT be claimed as sole individual authorship.
  - **RoomRTC (4-person team):** Individual ownership covers building the SDP library from scratch, contributing to STUN RFC 5389 / ICE candidate gathering / RTP logic, proposing `.conf` STUN configuration, multi-threaded RTP sender/receiver architecture, Cargo workspace modularity, and MVC UI structure, and diagnosing/fixing the RTP deadlock. The WSS/TLS signaling server, JWT session routing, DTLS/SRTP implementation, AES-128/256, HMAC-SHA1, and replay-attack protection MUST NOT be claimed as personal contributions.
  - **PSA & PMTool (team project):** Individual ownership MUST be stated accurately (e.g., *"Participated in requirements elicitation"*, *"Produced an SRS"*, *"Designed the architecture"*, *"Implemented the backend"*) and MUST NOT claim sole leadership (*"Led the requirements process"*) without verifiable individual evidence.
  - **Balatro Clone (5-person team, 4 iterations in 5 weeks):** Individual responsibilities MUST be clearly distinguished from team deliverables, reporting test coverage only where verified.

**Rationale:** Clear ownership boundaries demonstrate engineering maturity, accountability, and collaborative integrity, preventing credibility loss when evaluators inspect git history or probe project decisions in interviews.

### III. Spec-Driven Development with Human-in-the-Loop (F03, Anti-Vibe-Coding)

- Every non-trivial change MUST originate from an approved specification before any implementation code is written, executed under active human supervision, architectural judgment, and explicit validation (human-in-the-loop).
- Unverified AI-generated output produced without specification alignment or human review (*vibe coding*) MUST NOT enter the codebase.
- Specifications MUST execute in the deadlock-free progressive sequence (`SPEC-01` through `SPEC-11`) defined in `docs/producto/cronograma-producto.md`, confirming that prerequisite specifications are closed before starting the next increment.
- Features, sections, or behavioral changes outside the approved specification scope MUST NOT be implemented without prior spec revision and human approval.

**Rationale:** Enforcing Spec-Driven Development preserves architectural coherence across incremental releases and establishes this public repository as a verifiable, real-world proof of `F03` rather than rhetorical AI claims.

### IV. Dependency-Free Static Architecture and Layered Navigation

- The portfolio website MUST be implemented exclusively with `HTML5`, `Vanilla CSS`, and `Vanilla JavaScript`, with zero runtime frameworks, zero third-party UI libraries, and zero build tools, isolating all website source files under `src/` for direct static deployment on GitHub Pages via `.github/workflows/deploy-pages.yml`.
- The site MUST preserve the two-layer navigation architecture:
  - `Home` (`src/index.html`, served at `/`) acts as synthesis and navigation, presenting all flagship and personal projects in concise summary cards with direct links to GitHub repositories and live deployments whenever available.
  - `src/projects/<slug>.html` (served at `/projects/<slug>.html`) acts as shareable technical depth, delivering structured case-study coverage (`F01`–`F06`) alongside redundant links to the repository, live deployment/demo, and video walkthrough when available.
- All interactive behaviors (such as CV download selection, navigation, and contact actions) MUST function natively on static hosting without requiring a custom backend service.
- All user-facing content rendered on the website (`src/index.html` and `src/projects/*.html`) MUST be written in clear, professional English.

**Rationale:** A dependency-free static architecture ensures fast loading, minimal maintenance burden, full code inspectability, and frictionless GitHub Pages hosting, while layered navigation satisfies both 30-second recruiter scans and deep technical evaluation.

### V. Accessibility, Responsiveness, and Shadcn Dark Visual System

- Accessibility is NON-NEGOTIABLE: every page and interactive control MUST meet **WCAG 2.2 AA** standards, including complete keyboard navigation, visible focus states, semantic HTML landmarks and ARIA attributes, readable text-to-background contrast, and respect for `prefers-reduced-motion`.
- Responsiveness is NON-NEGOTIABLE: every section and case-study layout MUST render cleanly across mobile, tablet, standard desktop, and ultrawide viewports with zero horizontal overflow.
- Visual System Binding: all user-facing sections, pages, and components MUST conform to the `shadcn` dark developer-first design system defined in `.agents/skills/shadcn/SKILL.md`, consuming all visual primitives strictly through CSS custom properties centralized in `src/css/tokens.css` via `var()` and avoiding scattered hardcoded visual literals in component stylesheets.
- Technical artifacts (architecture and protocol diagrams, code excerpts, terminal outputs, coverage reports, and CI workflows) MUST serve as the primary visual material. Generic stock photos, arbitrary decorative illustrations, logo grids, skill percentage bars, and excessive animations MUST NOT be used.
- The `impeccable` skill MAY be used as an optional UX audit and polish aid, strictly subordinate to `.agents/skills/shadcn/SKILL.md` and `src/css/tokens.css`. Replacing or departing from the `shadcn` dark visual system MUST require a formal constitutional amendment.

**Rationale:** WCAG 2.2 AA accessibility, responsive layouts, centralized tokenization, and a single authoritative visual system prevent design drift across incremental specs while keeping component-level implementation rules cleanly decoupled in `.agents/skills/shadcn/SKILL.md` and `src/css/tokens.css`.

### VI. Continuous Traceability and Incremental Evolution

- Every user story (`US-R1-01` through `US-R4-04`) and specification (`SPEC-01` through `SPEC-11`) MUST be verified against all of its `Dado / Cuando / Entonces` (`Given / When / Then`) acceptance criteria in desktop and mobile viewports, confirming zero `404` errors across internal and external links and a clean browser console with zero runtime errors.
- Whenever a specification introduces, expands, or connects existing sections (including `Hero`, `About`, `Engineering Profile`, and `Footer`), the design decision, affected files, and resolution status of cross-section dependencies (`DEP-01`–`DEP-04`) or pending items (`MIS-01`–`MIS-04`) MUST be updated in `docs/producto/PORTFOLIO_TRACEABILITY.md` before closing the iteration.
- An iteration MUST NOT be marked complete while unresolved discrepancies remain between the live site, backlog acceptance criteria, and `docs/producto/PORTFOLIO_TRACEABILITY.md`.

**Rationale:** Vertical incremental releases naturally revisit earlier sections; continuous acceptance verification and synchronized traceability prevent silent regressions, broken anchors, and documentation drift.

## Technical & Content Constraints

- **Stack & Deployment Boundary:** Only `HTML5`, `Vanilla CSS`, and `Vanilla JavaScript` are permitted for the public site under `src/`; no frameworks, preprocessors, bundlers, or external runtime dependencies MAY be introduced without a MAJOR constitutional amendment. Hosting remains static on GitHub Pages at `https://valentinocarmonas.github.io/`, publishing `src/` directly via `.github/workflows/deploy-pages.yml` (zero build step).
- **Language Separation:** All rendered website copy, metadata, and UI labels (`src/index.html`, `src/projects/*.html`) MUST be in English. Internal product documentation under `docs/producto/` MUST remain in neutral professional Spanish. Constitutional governance documents under `.specify/memory/` MUST be maintained in technical English.
- **Role Positioning & Skill-Tier Honesty:** The portfolio MUST position Valentino strictly as an Early Career Backend Software Engineer practicing AI-assisted development under SDD (with Systems/Networking as supporting depth) and MUST NOT position him as a senior engineer, frontend specialist, visual designer, DevOps/SRE specialist, DBA, or ML research engineer. `Engineering Profile` MUST visually and textually separate practical project-proven technologies from academic familiarity (`Go`, `C/C++`, `Smalltalk`, `Assembly`, `Neo4j`, `Cassandra`), and MUST NOT present `Go` or `C/C++` as strong practical experience.
- **Auditable `F03` Case Studies (EasyEat & Portfolio):** **EasyEat** (`src/projects/easyeat.html`, public repository `https://github.com/ValentinoCarmonaS/G12---GDSI`, 28 Spec Kit specs across 9 sprints in a 6-person team) and this repository (**Engineering Portfolio**, `src/projects/engineering-portfolio.html`, `docs/producto/*`, `.specify/*`, and `.agents/*`) MUST be maintained as the primary verifiable case studies of `F03` (AI-assisted SDD with human-in-the-loop), documenting genuine specification leadership, human course corrections, scope pruning, and verification artifacts.
- **Algorithmic Evidence Discipline:** `Algorithms & Data Structures` MUST present verified LeetCode metrics concisely—strictly sourced from `docs/producto/evidencia-y-reglas.md`—linked to real project applications (such as poker hand evaluation in Balatro Clone and DFS/cycle detection in Sokoban), and MUST NOT devolve into an exhaustive problem feed.

## Development Workflow & Quality Gates

- **Mandatory SDD Pipeline:** Every non-trivial increment MUST follow the Spec Kit workflow in order: `speckit-constitution` -> `speckit-specify` -> `speckit-plan` -> `speckit-tasks` -> `speckit-implement`, invoking `speckit-clarify` or `speckit-analyze` whenever ambiguities or cross-artifact mismatches emerge.
- **Pre-Specification Context Verification:** Before drafting any `SPEC-xx`, the author MUST verify prerequisite closure in `docs/producto/cronograma-producto.md`, copy exact user stories and acceptance criteria from `docs/producto/backlog-producto.md`, audit factual and authorship limits in `docs/producto/evidencia-y-reglas.md`, and inspect open items in `docs/producto/PORTFOLIO_TRACEABILITY.md`.
- **Mandatory Quality Gates (Definition of Done):** No `SPEC-xx` MAY be closed until all five gates pass:
  1. **Integrity & Ownership Gate:** Zero fabricated metrics, zero hype wording, zero authorship rule violations (`F04`), zero retroactive `F03` claims, and accurate `CI` labeling.
  2. **Acceptance Criteria Gate:** 100% of `Dado / Cuando / Entonces` criteria for the stories in `docs/producto/backlog-producto.md` verified in browser.
  3. **Accessibility, Responsive & Design System Gate:** Verified across desktop and mobile viewports against WCAG 2.2 AA (zero horizontal overflow, full keyboard operability, valid ARIA attributes, compliant contrast), centralized `src/css/tokens.css` token usage, and full conformance with `.agents/skills/shadcn/SKILL.md`.
  4. **Runtime & Link Integrity Gate:** Zero `404` internal/external links and zero console errors.
  5. **Traceability Gate:** `docs/producto/PORTFOLIO_TRACEABILITY.md` updated with all new design decisions, section expansions, and closed `DEP-xx`/`MIS-xx` entries.

## Governance

- **Supremacy:** This constitution supersedes ad-hoc implementation choices, unverified AI recommendations, and informal styling or copy shortcuts. Whenever a draft specification, plan, or code change conflicts with this constitution, the constitution MUST prevail unless formally amended.
- **Amendment Procedure:** Amendments MUST be proposed with explicit rationale, reviewed for impact across `docs/producto/` (`definicion-producto.md`, `usm-producto.md`, `backlog-producto.md`, `cronograma-producto.md`, `evidencia-y-reglas.md`, and `PORTFOLIO_TRACEABILITY.md`), and explicitly approved by the repository owner (Valentino Carmona). Any replacement of or departure from the `shadcn` dark visual system mandated by Principle V MUST go through a formal constitutional amendment, record the decision in `docs/producto/PORTFOLIO_TRACEABILITY.md`, and update `src/css/tokens.css` and `.agents/skills/shadcn/SKILL.md` consistently without relaxing accessibility or responsiveness requirements.
- **Versioning Policy:** Constitutional revisions MUST follow Semantic Versioning (`MAJOR.MINOR.PATCH`):
  - `MAJOR`: Backward-incompatible governance changes, or removal/redefinition of an existing core principle.
  - `MINOR`: Addition of a new principle or governance section, or material expansion of binding guidance.
  - `PATCH`: Non-semantic clarifications, wording refinements, or typographical fixes.
- **Compliance Review:** Constitutional compliance MUST be checked during `speckit-plan`, verified during code/content review, and signed off before closing every `SPEC-xx` (culminating in the full MVP compliance audit in `SPEC-11` / `US-R4-04`). Operational product context and document pointers live in `docs/producto/README.md`.

**Version**: 1.2.0 | **Ratified**: 2026-12-06 | **Last Amended**: 2026-12-14
