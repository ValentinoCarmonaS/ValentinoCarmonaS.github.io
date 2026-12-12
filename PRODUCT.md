# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Technical Recruiters & Talent Acquisition (`R01`):** Perform a 10-to-30-second initial scan and a 2-minute profile check. They filter out buzzword-heavy resumes without real projects and look for clear early-career potential, collaboration signals, and explicit separation of individual vs. team contributions (`F04`).
- **Technical Evaluators (`R02` — Engineering Managers, Backend Tech Leads, AI/Innovation Leads, Backend Engineers):** Analytical and skeptical readers who inspect architecture decisions, trade-offs, GitHub repositories (tests, error handling, commits, PRs, CI), and reject unverified AI-generated *vibe coding*.
- **Hiring Decision-Makers (`R03` — Heads of Engineering, Seed-Stage CTOs):** Time-constrained evaluators assessing ownership, end-to-end backend delivery under real constraints, evidence-based reasoning, and growth trajectory.

## Product Purpose

Personal engineering portfolio for Valentino Carmona (`valentinocarmonas.github.io`), a Computer Engineering student (degree in progress at FIUBA, University of Buenos Aires) focused on Backend Software Engineering and AI-assisted development under Spec-Driven Development (SDD).

The site exists to reduce hiring uncertainty for an Early Career candidate without formal corporate employment history by presenting verifiable technical evidence across the full software lifecycle: understanding problems and requirements, designing software, implementing backend systems and databases, testing and debugging, justifying trade-offs, and documenting lessons learned. Success means recruiters understand the profile within two minutes and technical evaluators can audit code, decisions, authorship, and SDD methodology directly without friction.

## Positioning

An Early Career Computer Engineering and Backend Software Engineering portfolio grounded in verifiable artifacts, explicit ownership boundaries (`F04`), and disciplined AI-assisted engineering via Spec-Driven Development with human-in-the-loop (`F03`).

- **Differentiates from:** Generic early-career resumes that list technologies or coursework without technical context, and AI-assisted projects produced through unreviewed *vibe coding*.
- **Explicit non-positioning:** Not a senior engineer, not a frontend or visual-design specialist, not a DevOps/SRE specialist, not a DBA, and not an ML research engineer.

## Operating Context

- **Two-layer static navigation:** `src/index.html` (`/`) serves as concise synthesis and navigation (scannable summary cards with direct links to GitHub repositories and live deployments); `src/projects/<slug>.html` (`/projects/<slug>.html`) serves as shareable technical depth covering `F01`–`F06` (case studies, verifiable repositories, SDD records, ownership matrix, testing/debugging evidence, and learning log).
- **External audit flow:** Visitors routinely jump from the portfolio straight into GitHub repositories, commits, CI workflows, `.specify/` governance docs, `docs/producto/` Lean Inception artifacts, and direct PDF CV download (`src/assets/valentino_carmona_cv.pdf`).
- **Incremental delivery:** Evolved in strict vertical releases (`SPEC-01` through `SPEC-11`) under GitHub Spec Kit and `.specify/memory/constitution.md`, tracked in `docs/producto/PORTFOLIO_TRACEABILITY.md`.

## Capabilities and Constraints

- **Static zero-dependency stack:** Public website source is isolated under `src/` using pure `HTML5`, `Vanilla CSS`, and `Vanilla JavaScript` — zero frameworks, zero CSS preprocessors, zero bundlers, zero runtime UI libraries, and zero build steps. Deployed statically to GitHub Pages (`https://valentinocarmonas.github.io/`) via `.github/workflows/deploy-pages.yml`.
- **Language boundary:** All rendered user-facing website copy, metadata, and UI labels (`src/index.html`, `src/projects/*.html`) must be written in clear, professional English. Internal Lean Inception and traceability docs under `docs/producto/` remain in neutral Spanish; constitutional governance under `.specify/memory/` remains in technical English.
- **Constitutional visual subordination:** All UI design and refinement is governed by `.specify/memory/constitution.md` (Principle V), `.agents/skills/shadcn/SKILL.md`, and centralized tokens in `src/css/tokens.css`. The `impeccable` skill operates strictly as an audit, critique, and refinement aid subordinate to `shadcn/SKILL.md` and `src/css/tokens.css`; departing from or replacing the visual system requires a formal constitutional amendment.
- **Strict factual and copy constraints:**
  - Never use unsupported hype adjectives (*"world-class"*, *"production-grade"*, *"highly scalable"*, *"enterprise-grade"*, *"complete"*, *"perfect"*, *"zero technical debt"*, *"optimal complexity"*).
  - Never publish unmeasured or fabricated metrics (speedups, traffic, user counts, uptime, revenue).
  - Always label automated workflows strictly as `CI`, never `CI/CD` where continuous deployment does not exist.
  - Preserve strict authorship boundaries (`F04`) on team projects (RoomRTC, PSA & PMTool, Balatro Clone) and never retroactively claim AI/SDD (`F03`) where it was not applied.
  - State academic status at FIUBA/UBA as in progress and English proficiency strictly through observable facts (daily technical reading and audiovisual consumption without subtitles, daily programming in English, functional writing and conversation in active practice — never claim unobtained CEFR or official exam certifications).
  - Visually and textually separate practical project-proven stack from academic familiarity (`Go`, `C/C++`, `Smalltalk`, `Assembly`, `Neo4j`, `Cassandra`).

## Brand Commitments

- **Identity:** Valentino Carmona — Engineering Portfolio.
- **Voice:** Direct, technical, factual, transparent about trade-offs and limitations, zero marketing fluff.
- **Binding visual system:** Shadcn Dark Developer-First governed by `.agents/skills/shadcn/SKILL.md` and `src/css/tokens.css` (dark canvas `#0b0b0d`, sparing warm gold accent `#c9a96e`, `Geist` upright sans + `DM Mono` technical mono, flat tonal layering with `1px` borders and crisp `4px`/`6px` radii).
- **Verified visual and document assets:**
  - `src/img/valentino-carmona.png` (Hero portrait)
  - `src/img/about-identity.png` (About / Engineering Identity illustration)
  - `src/img/escudo-de-armas.png` (Family coat of arms in Footer)
  - `src/assets/valentino_carmona_cv.pdf` (Single verified CV for direct download)

## Evidence on Hand

- **Implemented site source:** `src/index.html` (Hero, About / Engineering Identity, Engineering Profile, Education & Languages, Contact & Availability, Footer), modular CSS in `src/css/` (`tokens.css`, `base.css`, `hero.css`, `about.css`, `profile.css`, `education.css`, `contact.css`, `footer.css`), and vanilla JS in `src/js/` (`hero.js`, `scroll-reveal.js`, `contact.js`).
- **Governance & SDD (`F03`) evidence:** `.specify/memory/constitution.md`, `docs/producto/` (`definicion-producto.md`, `usm-producto.md`, `backlog-producto.md`, `cronograma-producto.md`, `evidencia-y-reglas.md`, `PORTFOLIO_TRACEABILITY.md`), `specs/`, and `.agents/`.
- **Planned / not yet built (do not fabricate):** `Projects`, `Engineering Practices`, and `Algorithms & Data Structures` sections; case-study pages under `src/projects/<slug>.html`; and social preview image `src/img/og-preview.png` (1200×630, planned for Release 4). No testimonials, corporate employment history, or official language certificates exist.

## Product Principles

1. **Verifiability and Truthfulness:** Every technical claim must point to inspectable code, architecture explanations, or measured evidence; concrete action statements replace hype.
2. **Explicit Authorship (`F04`):** Individual work and team deliverables are always separated with auditable verbs so repository inspections confirm every claim.
3. **Spec-Driven Development with Human-in-the-Loop (`F03`):** Non-trivial changes follow approved specs under human architectural judgment; this repository itself serves as verifiable proof of the practice.
4. **Dependency-Free Static Layered Architecture:** Pure HTML5, Vanilla CSS, and Vanilla JS deliver fast loading, full inspectability, and clean two-layer navigation between executive summary and technical depth.
5. **Accessibility and Visual Restraint:** WCAG 2.2 AA accessibility, responsive zero-overflow layouts, and technical artifacts as primary visual evidence outrank decorative flourishes.

## Accessibility & Inclusion

- **Standard:** Mandatory **WCAG 2.2 AA** compliance across all pages and interactive states.
- **Contrast:** Text contrast >= 4.5:1 (`--color-text-primary`, `--color-text-secondary`, `--color-accent`, and semantic status tokens) and interactive border/UI contrast >= 3:1 (never use decorative `--color-text-tertiary` for readable text or sole interactive boundaries).
- **Interaction & motion:** Full keyboard operability, explicit `:focus-visible` states, semantic landmarks with `aria-labelledby`, touch targets >= 24×24px desktop and >= 44×44px mobile/touch, complete degradation under `prefers-reduced-motion: reduce`, and zero horizontal overflow across mobile, tablet, desktop, and ultrawide viewports.
