# Implementation Plan: Realign Hero, About, and Footer to the New Product Vision

**Branch**: `001-realign-portfolio-vision` | **Date**: 2026-12-07 | **Spec**: [spec.md](spec.md)  
**Input**: Feature specification from `specs/001-realign-portfolio-vision/spec.md` (`US-R1-01`, Release R1 · Activity A01 · Scope: Product Vision, `F03`)  
**Research Basis**: [research.md](research.md)

---

## Summary

Realign the existing static portfolio home page (`index.html`, `css/tokens.css`, `css/base.css`, `css/hero.css`, `css/about.css`, `css/footer.css`, and `js/hero.js`) plus repository documentation (`docs/producto/PORTFOLIO_TRACEABILITY.md`, `README.md`, and `.nojekyll`) to the new Product Vision (`FR-001`–`FR-013`). Technically, the plan updates document metadata and visible copy in `Hero`, `About`, and `Footer` to communicate Backend Software Engineering and AI-assisted development under Spec-Driven Development (SDD); reframes `About`'s sub-block from exploratory wording to applied human-in-the-loop practice with integrated technical focus (renaming `.about__interests*` to `.about__practice*` and eliminating all references to a standalone `Interests` section); streamlines `Footer`'s `Portfolio Status` to the exact eight active User Story Map (USM) sections as non-interactive indicators; enforces direct download of the sole existing CV (`docs/valentino_carmona_cv.pdf`) synchronized with `MIS-01`; executes the `SPEC-01` constitutional `shadcn` dark visual migration (`EB Garamond` -> upright `Geist` + `--radius-sm`/`--radius-md`); remediates WCAG 2.2 AA contrast, semantic landmarks/headings, and mobile touch targets; and fixes the double-delay entrance bug in `js/hero.js`.

---

## Technical Context

**Language/Version**: HTML5, Vanilla CSS (CSS Custom Properties, Grid, Flexbox), Vanilla JavaScript (ES5/ES6 browser-native IIFE)  
**Primary Dependencies**: Zero runtime frameworks, zero UI libraries, zero build tools; Google Fonts (`Geist` weights `300;400;500;600` and `DM Mono` weights `300;400;500`)  
**Storage**: Static repository files only (`docs/valentino_carmona_cv.pdf`, `img/*.png`); no database or backend persistence  
**Testing**: Browser-based manual and DevTools/Playwright verification across desktop (`1280px`, `1440px`, `1920px`) and mobile (`360px`, `390px`, `680px`) viewports, automated WCAG contrast checks, keyboard/screen-reader accessibility audit, link/download HTTP 200 verification, and editorial truthfulness audit (documented in [quickstart.md](quickstart.md))  
**Target Platform**: Static web hosting on GitHub Pages (`main` / root with `.nojekyll`) at `https://valentinocarmonas.github.io/`, evergreen desktop and mobile browsers  
**Project Type**: Dependency-free static web application (single-page home + future multi-page case studies)  
**Performance Goals**: Immediate Hero comprehension in `< 30 seconds` (`SC-001`), crisp Hero entrance (`530ms` final stagger trigger `< 1s`, `~1.23s` full transition settle after removing double-delay in `js/hero.js`), zero console errors, zero 404 resource failures (`SC-004`, `SC-005`)  
**Constraints**: Strict adherence to `.specify/memory/constitution.md` v1.0.0 (`EVIDENCE_FIRST`, `OWNERSHIP_FIRST`, `NO_HYPE`, `NO_FAKE_METRICS`, English-only UI, Spanish internal docs under `docs/producto/`), `.agents/skills/shadcn/SKILL.md`, WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3:1` UI/large text, keyboard/focus-visible, `prefers-reduced-motion`), zero horizontal overflow, and strict `SPEC-01` scope boundaries  
**Scale/Scope**: Single public HTML entry point (`index.html`: `Hero`, `About`, `Footer`), 5 modular CSS files, 1 JS adjustment (`js/hero.js`), 1 root deployment marker (`.nojekyll`), 1 verified CV asset (`docs/valentino_carmona_cv.pdf`), and 2 synchronized Markdown documentation files (`docs/producto/PORTFOLIO_TRACEABILITY.md`, `README.md`)

---

## Constitution Check

*GATE: Evaluated before Phase 0 research and re-evaluated post-Phase 1 design against `.specify/memory/constitution.md` v1.0.0.*

| Constitutional Principle / Constraint | Pre-Research Status | Post-Design Status | Plan Compliance Evidence |
|---|---|---|---|
| **I. Verifiability & Truthfulness** (`EVIDENCE_FIRST`, `NO_HYPE`, `NO_FAKE_METRICS`) | PASS | PASS | All copy updates in `Hero`, `About`, `Footer`, `<title>`, and meta descriptions use factual, hype-free English. FIUBA/UBA Computer Engineering remains explicitly in progress. Zero fabricated metrics, zero graduation/employment claims, zero retroactive SDD attribution on prior projects (`FR-006`, `FR-012`, `SC-006`). |
| **II. Explicit Authorship & Ownership** (`OWNERSHIP_FIRST` / `F04`) | PASS | PASS | Existing evidence lines on the three `About` pillars (PSA & PMTool, Balatro Clone, RoomRTC) remain factual and unchanged without claiming sole ownership of team deliverables (`FR-006`). |
| **III. Spec-Driven Development with Human-in-the-Loop** (`F03`, Anti-Vibe-Coding) | PASS | PASS | Originated from approved `specs/001-realign-portfolio-vision/spec.md` (`SPEC-01`), preceded by Phase 0C artifacts and explicit human design confirmation via `grill-me` before any code changes. Scope stays strictly within `US-R1-01`. |
| **IV. Dependency-Free Static Architecture & Layered Navigation** | PASS (gap `.nojekyll` noted) | PASS | Strictly `HTML5`, `Vanilla CSS`, `Vanilla JS`; zero frameworks/bundlers. Creates missing `.nojekyll` in repo root. Preserves native static CV download (`docs/valentino_carmona_cv.pdf`) and English-only UI. |
| **V. Accessibility, Responsiveness & Shadcn Dark Visual System** | PASS (remediation required) | PASS | Completes `SPEC-01` `shadcn` migration (`EB Garamond` -> upright `Geist`, adds `--radius-sm: 4px` & `--radius-md: 6px`), keeps all visual primitives in `css/tokens.css`, remediates all 7 failing `--color-text-tertiary` text usages and `.footer__cv-btn`'s default border to `>= 5.76:1`, adds `<main>` and footer headings, ensures `>= 24x24px` desktop and `>= 44x44px` mobile targets and zero horizontal overflow (`FR-013`). |
| **VI. Continuous Traceability & Incremental Evolution** | PASS | PASS | Explicitly plans synchronization of `docs/producto/PORTFOLIO_TRACEABILITY.md` (`MIS-01`, `DEP-04` factual note, scope header, `SPEC-01` design decisions) and `README.md` prior to iteration closure (`FR-011`). |
| **Language Separation Constraint** | PASS | PASS | Website UI/metadata strictly in professional English; `docs/producto/PORTFOLIO_TRACEABILITY.md` stays in neutral professional Spanish; SDD spec/plan artifacts under `specs/001-realign-portfolio-vision/` in English per product-owner directive. |
| **Mandatory Quality Gates (5 DoD Gates)** | PASS | PASS | All 5 gates (Integrity & Ownership, Acceptance Criteria, Accessibility/Responsive/Design System, Runtime & Link Integrity, Traceability) are mapped directly into [quickstart.md](quickstart.md). |

**Gate Decision**: **PASS** (zero unjustified violations; Complexity Tracking table empty).

---

## Project Structure

### Documentation (this feature)

```text
specs/001-realign-portfolio-vision/
├── spec.md              # Approved functional specification (FR-001..FR-013, SC-001..SC-006)
├── checklists/
│   └── requirements.md  # Specification quality validation checklist (16/16 passed)
├── research.md          # Phase 0 output: codebase audit, WCAG 2.2 AA math, resolved decisions
├── plan.md              # This file: Phase 1 technical implementation plan (/speckit-plan)
└── quickstart.md        # Phase 1 output: end-to-end acceptance & QA verification protocol
```

*Note on omitted Phase 1 artifacts*: `data-model.md` and `contracts/` are intentionally omitted because this project is a dependency-free static HTML5/CSS/JS site with no database, persisted schema, or external service API. `tasks.md` is intentionally not created in this phase (deferred to `/speckit-tasks`).

### Source Code & Repository Layout (repository root)

```text
.
├── .nojekyll                              # [ADD] Empty GitHub Pages static marker (Constitution IV)
├── index.html                             # [MODIFY] Metadata, <main>, Hero, About, Footer, CV links
├── README.md                              # [MODIFY] Sync positioning, stack/design, tree, 8 USM sections, CV
├── css/
│   ├── tokens.css                         # [MODIFY] Remove --font-editorial; add --radius-sm & --radius-md
│   ├── base.css                           # [MODIFY] Upright Geist headings; tokenized focus radius
│   ├── hero.css                           # [MODIFY] Upright Geist, AA credential contrast, 4px radius, touch targets
│   ├── about.css                          # [MODIFY] Upright Geist, 6px media radius, AA contrast, .about__practice*
│   └── footer.css                         # [MODIFY] Upright Geist, AA status/metadata contrast, 4px radius, touch targets
├── js/
│   ├── hero.js                            # [MODIFY] Remove double-delay stagger bug & unused constant
│   └── scroll-reveal.js                   # [UNCHANGED] Verified compatible with <main> wrapper
├── docs/
│   ├── valentino_carmona_cv.pdf           # [VERIFY] Existing single CV file (289,333 bytes), direct download target
│   └── producto/
│       └── PORTFOLIO_TRACEABILITY.md      # [MODIFY] Reconcile MIS-01, fix DEP-04 note & scope, log SPEC-01 decisions
└── img/
    ├── valentino-carmona.png              # [UNCHANGED] Hero portrait
    ├── about-identity.png                 # [UNCHANGED] About illustration
    └── escudo-de-armas.png                # [UNCHANGED] Footer heraldic stamp
```

**Structure Decision**: Retain the existing flat, dependency-free modular static repository structure (`index.html`, `css/<module>.css`, `js/<module>.js`, `docs/`, `img/`). No new directories, stylesheets, scripts, or dependencies are introduced.

---

## Architecture & Concrete Changes by Affected File

### 1. Document Structure, Metadata & Content — `index.html`

#### 1.1 `<head>` Metadata & Font Loading (`FR-003`, `FR-012`, Constitution V)
- **Google Fonts `<link>`**: Remove `EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&` so only `Geist` (`300;400;500;600`) and `DM Mono` (`300;400;500`) load.
- **`<title>` & `og:title`**: Update both to:
  `Valentino Carmona · Backend Software Engineering & AI-Assisted SDD`
- **`<meta name="description">` & `<meta property="og:description">`**: Align both to state factually: Computer Engineering student at FIUBA/UBA focused on Backend Software Engineering, software design, databases, systems, and AI-assisted development under Spec-Driven Development (SDD). Zero hype adjectives or unverified claims.
- **Unchanged meta tags**: Keep `og:type`, `og:url` (`https://valentinocarmonas.github.io/`), `og:image` (`MIS-03`, out of scope for `US-R4-02`), and `theme-color` (`#0b0b0d`).

#### 1.2 Semantic Landmark Wrapper (`FR-013`, `shadcn/SKILL.md`)
- Wrap `<section class="hero" id="hero">` and `<section class="about" id="about">` inside a single `<main id="main-content">` landmark before `<footer class="footer" id="footer">`.
- Confirm `js/scroll-reveal.js` selector (`section:not(.hero) .reveal-up, article:not(.hero) .reveal-up`) continues observing `#about` elements unchanged.

#### 1.3 Section 01 — `Hero` (`FR-001`, `FR-002`, `FR-010`, `FR-012`, `FR-013`)
- **`.hero__kicker`**: `Backend Software Engineering · AI-Assisted SDD`
- **`<h1 class="hero__name">`**: `Valentino<br />Carmona` (sole `<h1>` on page).
- **`.hero__statement`**: Realign to concisely combine backend foundations and AI-assisted SDD without hype, e.g.:
  `Building backend systems with a focus on software design, databases, systems engineering, and AI-assisted development under Spec-Driven Development (SDD).`
- **`.hero__credential`**: Retain exact factual in-progress academic status:
  `Computer Engineering Student · FIUBA / UBA` (zero claims of graduation or formal corporate experience).
- **`.hero__cta` controls**:
  - Retain the 3 operational icon links (`GitHub` -> `https://github.com/ValentinoCarmonaS`, `LinkedIn` -> `https://www.linkedin.com/in/valentinocarmona`, `Email` -> `mailto:valencarmoon@gmail.com`) with `target="_blank" rel="noopener noreferrer"` on external links and clear `aria-label`s.
  - Retain direct single-file CV download control: `<a class="hero__cv-btn" href="docs/valentino_carmona_cv.pdf" aria-label="Download CV (PDF)" download>`. Confirm zero dropdown markup or nonexistent language selectors.

#### 1.4 Section 02 — `About / Engineering Identity` (`FR-004`, `FR-005`, `FR-006`, `FR-012`, `FR-013`)
- **`.about__heading` (`<h2>`)**: Preserve `Hello!` (`id="about-heading"`).
- **`.about__statement`**: Align opening identity statement to incorporate AI-assisted SDD alongside Backend Software Engineering, e.g.:
  `I'm Valen, a Computer Engineering student focused on Backend Software Engineering and AI-assisted development under Spec-Driven Development (SDD).`
- **`.about__body`**: Preserve and refine narrative integrating core design and runtime technical interests (`software design, systems, protocols, concurrency, and state`) together with structured, maintainable engineering under human-supervised SDD workflows — strictly factual and hype-free.
- **`.about__pillars` (`01 Understand`, `02 Design`, `03 Go Deep`)**: Preserve all three pillars and their verifiable project evidence lines (`PSA & PMTool`, `Balatro Clone`, `RoomRTC`) verbatim in substance, adding **zero** links to unpublished case-study pages (`US-R2-05` out of scope) and making **zero** retroactive SDD/AI claims on those projects (`FR-006`).
- **Dedicated Applied Practice & Technical Focus sub-block** (replacing `.about__interests`):
  - Lock the canonical DOM/CSS class contract to: `.about__practice`, `.about__practice-label`, `.about__practice-summary` (concise prose articulating applied human-supervised SDD and agentic AI workflow), `.about__practice-list`, `.about__practice-item`, and `.about__practice-sep` (decorative `aria-hidden="true"` separator). Update the HTML section comment above the block (removing `<!-- Current interests -->`).
  - Replace label `"Currently exploring"` with `"Applied Practice & Technical Focus"`.
  - Present **Spec-Driven Development (SDD)** and **Agentic AI** explicitly as an **applied methodological practice under human supervision** (not exploration or *vibe coding*), and integrate the full active technical focus set (`software design`, `systems`, `protocols`, `concurrency`, `state`, `agentic AI`, and `SDD`) cleanly so no standalone `Interests` section is needed or referenced anywhere (`FR-004`, `FR-005`, `SC-002`).
- **`.about__motto`**: Preserve Latin family motto (`lang="la"`) unchanged, adding `role="note"` on `.about__motto` so its existing `aria-label="Family motto"` conforms to ARIA in HTML.

#### 1.5 `Footer` (`FR-007`, `FR-008`, `FR-009`, `FR-010`, `FR-012`, `FR-013`)
- **Semantic headings in `[A] Portfolio Status`**:
  - Promote `<p class="footer__status-label" id="footer-status-heading">Portfolio Status</p>` to `<h2 class="footer__status-label" id="footer-status-heading">Portfolio Status</h2>`.
  - Promote both `<p class="footer__status-group-label">` elements (`Currently Available`, `In Development`) to `<h3 class="footer__status-group-label">`.
- **Exact 8-section non-interactive `Portfolio Status` map (`FR-007`, `FR-008`)**:
  - `Currently Available` (2 read-only `<li>` items, zero `<a>` tags):
    1. `Hero`
    2. `About / Engineering Identity`
  - `In Development` (6 read-only `<li>` items, zero `<a>` tags):
    1. `Engineering Profile`
    2. `Projects`
    3. `Engineering Practices`
    4. `Algorithms & Data Structures`
    5. `Education`
    6. `Contact`
  - Explicitly remove `Selected Projects`, `Personal Backend Projects`, and `Interests`, and include zero chrome elements (`Global Nav`, `Footer`).
- **Band `[B] Identity + Links` (`FR-009`, `FR-010`)**:
  - Update `.footer__discipline` to `Backend Software Engineering · AI-Assisted SDD` (exact mirror of `Hero`).
  - Keep `.footer__name` (`Valentino Carmona`), `.footer__location` (`Palermo Soho, Buenos Aires, C.A.B.A, Argentina`), and all 4 operational links (`GitHub`, `LinkedIn`, `Email`, and direct `Download CV` pointing to `docs/valentino_carmona_cv.pdf` with `download` and `aria-label="Download CV (PDF)"`).
- **Band `[C] Heraldic Stamp`**:
  - Preserve motto, `img/escudo-de-armas.png`, and update static fallback year in `<span id="footer-year">2026</span>` (dynamic `new Date().getFullYear()` script remains intact).

---

### 2. Design Tokens & Global Styles — `css/tokens.css` & `css/base.css`

#### 2.1 `css/tokens.css` (Constitution Principle V & `shadcn/SKILL.md`)
- Update file header comment to reflect the active `Shadcn Dark Developer-First` design system anchored to the existing dark + warm gold palette.
- **Typography tokens**: Remove `--font-editorial: 'EB Garamond', Georgia, serif;`. Retain `--font-sans` (`'Geist', system-ui, sans-serif`) and `--font-mono` (`'DM Mono', 'Courier New', monospace`).
- **Geometry tokens**: Add under Border / Radius section:
  - `--radius-sm: 4px;` (buttons, badges, compact controls, focus outlines)
  - `--radius-md: 6px;` (cards, panels, media frames)
- **Color tokens**: Keep canonical palette unchanged (`--color-bg-base: #0b0b0d`, `--color-bg-raised: #111115`, `--color-bg-muted: #2a2a32`, `--color-text-primary: #f0ede8`, `--color-text-secondary: #8a8a96`, `--color-text-tertiary: #4a4a56`, `--color-accent: #c9a96e`, `--color-accent-dim`, `--color-accent-hover: #dbbf82`). Document via inline comment that `--color-text-tertiary` is strictly for decorative rules/borders and MUST NOT be used for readable text.

#### 2.2 `css/base.css`
- Migrate `h1, h2, h3, h4, h5, h6` from `font-family: var(--font-editorial)` / `var(--weight-regular)` to `font-family: var(--font-sans)`, `font-weight: var(--weight-semibold)`, `font-style: normal`, keeping `line-height: var(--leading-tight)`, `letter-spacing: var(--tracking-tight)`, and `color: var(--color-text-primary)`.
- Replace hardcoded `border-radius: 2px` on `:focus-visible` with `border-radius: var(--radius-sm)` (and scrollbar thumb with `var(--radius-sm)` or tokenized value) to eliminate stray geometry literals.
- Preserve `.page`, `.reveal-up`, `.reveal-up.is-visible`, and `@media (prefers-reduced-motion: reduce)`.

---

### 3. Component Stylesheets — `css/hero.css`, `css/about.css`, `css/footer.css`

#### 3.1 `css/hero.css` (`FR-001`, `FR-002`, `FR-013`, Constitution V)
- **Header comment**: Update stylesheet header comment from `Editorial Noir / Luxury Minimal` to `Shadcn Dark Developer-First`.
- **Typography**: Update `.hero__name` to `font-family: var(--font-sans)`, `font-weight: var(--weight-semibold)`, `font-style: normal` (removing `var(--font-editorial)` and `italic`).
- **Statement width**: Review `.hero__statement` `max-width` (e.g., `44ch`–`48ch` instead of `38ch`) so the updated Backend + AI-assisted SDD sentence wraps with balanced line count on desktop without pushing the CTA below the fold.
- **WCAG 2.2 AA Contrast**: Change `.hero__credential` color from `var(--color-text-tertiary)` (2.25:1 FAIL) to `var(--color-text-secondary)` (**5.76:1 PASS**).
- **Geometry & Interactive States**:
  - Add `border-radius: var(--radius-sm)` to `.hero__cv-btn` and `.hero__link`.
  - Add explicit `:active` state styling on `.hero__cv-btn` (e.g., `background-color: var(--color-accent-hover); border-color: var(--color-accent-hover); color: var(--color-bg-base);`) and `.hero__link` (`color: var(--color-accent-hover)`).
  - Ensure compliant interactive hit targets: `>= 24x24px` minimum (`min-height: 1.5rem` / comfortable block padding) on `.hero__link` at desktop (WCAG 2.2 AA 2.5.8) and `>= 44x44px` (`min-height: 2.75rem`) on `.hero__cv-btn` and mobile (`<= 680px`) `.hero__link` while keeping crisp desktop alignment.
- **Responsive Overflow Guard**: Allow `.hero__links` to wrap cleanly (`flex-wrap: wrap`) on narrow viewports (`360px`–`480px`) and ensure `.hero__kicker` wraps naturally with `overflow-wrap: break-word` if needed, preventing horizontal overflow.

#### 3.2 `css/about.css` (`FR-004`, `FR-005`, `FR-006`, `FR-013`, Constitution V)
- **Header & section comments**: Update stylesheet header and section comments from `Editorial Noir / Luxury Minimal` / `interests` / stale sticky-index comment to `Shadcn Dark Developer-First` and `Applied practice & technical focus`.
- **Typography**: Migrate `.about__heading`, `.about__statement`, and `.about__pillar-statement` from `var(--font-editorial)` + `font-style: italic` to `var(--font-sans)` + `font-style: normal`, adjusting weights (`--weight-semibold` for `.about__heading`, `--weight-medium` for `.about__statement` and `.about__pillar-statement`) for crisp visual hierarchy.
- **Geometry**: Replace `outline: 1px solid var(--color-text-tertiary); outline-offset: -1px;` on `.about__media` with `border: var(--rule-width) solid var(--rule-color); border-radius: var(--radius-md);`, and remove the dead `.about__media { outline: none; }` rule inside `@media (max-width: 680px)` so the `1px` border + `6px` rounded frame stays consistent across desktop and mobile viewports.
- **WCAG 2.2 AA Contrast**:
  - Change `.about__pillar-evidence` color from `var(--color-text-tertiary)` (2.25:1 FAIL) to `var(--color-text-secondary)` (**5.76:1 PASS**).
  - Change `.about__motto-text` color from `var(--color-text-tertiary)` (2.25:1 FAIL) to `var(--color-text-secondary)` (**5.76:1 PASS**).
- **Semantic Renaming & Cleanup**:
  - Rename `.about__interests*` selectors (including responsive rules inside `@media (max-width: 680px)`) to the locked contract: `.about__practice`, `.about__practice-label`, `.about__practice-summary` (`--font-sans`, `--color-text-secondary`, readable `max-width` and `--leading-loose`), `.about__practice-list`, `.about__practice-item`, and `.about__practice-sep`.
  - Ensure `.about__practice-sep` decorative dots remain `aria-hidden="true"` and clean on desktop/mobile.
  - Remove unused dead CSS selectors (`.about__section-label`, `.about__motto-text em`).
  - Keep `--color-text-tertiary` strictly on structural rules (`.about::before`, `.about__pillars`, `.about__pillar`, `.about__motto-rule`).

#### 3.3 `css/footer.css` (`FR-007`, `FR-008`, `FR-009`, `FR-010`, `FR-013`, Constitution V)
- **Header comment**: Update stylesheet header comment from `Editorial Noir / Luxury Minimal` (and `"No new tokens added"`) to `Shadcn Dark Developer-First`.
- **Typography**:
  - Migrate `.footer__name` from `var(--font-editorial)` + `font-style: italic` to `var(--font-sans)` + `font-weight: var(--weight-semibold)` + `font-style: normal`.
  - Ensure promoted `h2.footer__status-label` and `h3.footer__status-group-label` explicitly set `font-family: var(--font-mono)`, `font-weight`, `font-size`, and `letter-spacing` so inheriting `h2`/`h3` defaults from `base.css` does not alter their monospace label styling.
- **WCAG 2.2 AA Contrast**:
  - Elevate `.footer__status-item--available` color from `var(--color-text-secondary)` to `var(--color-text-primary)` (**16.84:1 PASS**), preserving gold checkmark (`--color-accent`, 8.79:1).
  - Remediate `.footer__status-item--dev` and `.footer__status-item--dev .footer__status-mark` from `var(--color-text-tertiary)` (2.25:1 FAIL) to `var(--color-text-secondary)` (**5.76:1 PASS**).
  - Remediate `.footer__location`, `.footer__motto`, and `.footer__copyright` from `var(--color-text-tertiary)` (2.25:1 FAIL) to `var(--color-text-secondary)` (**5.76:1 PASS**), and **remove `opacity: 0.6`** from `.footer__copyright`.
  - Remediate `.footer__cv-btn` default border from `var(--color-text-tertiary)` (`2.25:1` FAIL under WCAG 2.2 AA 1.4.11) to `var(--color-text-secondary)` (**5.76:1 PASS**), keeping `var(--color-accent)` on `:hover`/`:focus-visible` and `var(--color-accent-hover)` on `:active`.
- **Geometry & Interactive States**:
  - Add `border-radius: var(--radius-sm)` to `.footer__cv-btn` and `.footer__link`.
  - Add explicit `:active` states for `.footer__link` and `.footer__cv-btn` (`color: var(--color-accent-hover)`, `border-color: var(--color-accent-hover)`).
  - Replace hardcoded `14px`/`12px` SVG dimensions and `0.6rem` narrow-mobile font size with tokenized/rem values (keeping `.footer__motto` legible at `--text-xs` on narrow viewports with natural wrapping).
  - Ensure interactive links (`.footer__link`, `.footer__cv-btn`) meet `>= 24x24px` minimum on desktop (WCAG 2.2 AA 2.5.8) and `>= 44x44px` touch target height on mobile (`<= 680px`) without causing overflow.

---

### 4. Behavior & Deployment Files — `js/hero.js`, `js/scroll-reveal.js`, `.nojekyll`

- **`js/hero.js`**:
  - Remove the double-delay bug: set `el.style.transitionDelay = delay + "ms"` and trigger `el.classList.add("is-visible")` inside a **double `requestAnimationFrame`** (`requestAnimationFrame(() => requestAnimationFrame(...))`) so the browser paints the initial `.reveal-up` state before starting transitions (preventing first-frame transition coalescing while preserving zero-delay override under `prefers-reduced-motion`).
  - Remove the unused `const DURATION = 640;` variable.
  - Keep zero external dependencies and verify zero runtime console errors.
- **`js/scroll-reveal.js`**: No modification required; existing selector observes `.reveal-up` inside `<main><section id="about">`.
- **`.nojekyll`**: Create an empty file at repository root to disable Jekyll processing on GitHub Pages, matching Constitution Principle IV and `README.md`.

---

### 5. Static CV Asset & Documentation Synchronization (`FR-010`, `FR-011`)

- **`docs/valentino_carmona_cv.pdf`**:
  - Confirm file integrity (exists, readable non-empty PDF, 289,333 bytes) and exact relative path match in both `Hero` and `Footer` `Download CV` anchors (`href="docs/valentino_carmona_cv.pdf" download`).
- **`docs/producto/PORTFOLIO_TRACEABILITY.md`** (neutral professional Spanish per Language Separation constraint):
  - Update header metadata: `Scope actual: HERO (Section 01) · ABOUT (Section 02) · FOOTER` and `Ultima actualizacion: 2026-12-07`.
  - Update **`DEP-02`**: align the quoted Hero statement and replace `"Intereses actuales"` with the realigned applied AI/SDD practice & integrated technical focus sub-block (`.about__practice`).
  - Reconcile **`MIS-01`**: replace obsolete bilingual EN/ES dropdown description (`valentino_carmona_cv_en.pdf` / `valentino_carmona_cv_es.pdf` / `.hero__cv-dropdown`) with the ratified single-file direct download behavior (`docs/valentino_carmona_cv.pdf` linked from `Hero` and `Footer`).
  - Correct factual note on **`DEP-04`**: clarify that `.hero__scroll` does not currently exist in `index.html` or `css/hero.css` (remains `EN_ESPERA` for `US-R4-01`).
  - Update **Section 3 (Registro de Decisiones de Diseño)** for `HERO`, `ABOUT`, `FOOTER` (adding the missing `### FOOTER` decision table), and `SISTEMA VISUAL GLOBAL`: record updated Hero/Footer positioning, correct the Hero entrance animation duration from `640ms` to `700ms` (`--duration-slow`, single-delay fix), record removal of `Interests` and consolidation into `.about__practice`, 8-section non-interactive `Portfolio Status` map, mark the `SPEC-01` pending migration block (`Geist` + `--radius-sm`/`--radius-md`) as **completed**, and record WCAG 2.2 AA contrast/border remediation (`--color-text-tertiary` restricted to decorative rules), semantic `<main>`/`<h2>`/`<h3>`/`role="note"` landmarks, and `>= 24x24px` desktop / `>= 44x44px` mobile hit targets.
- **`README.md`**:
  - Update opening positioning description to Backend Software Engineering and AI-assisted development under Spec-Driven Development (SDD) as a Computer Engineering student at FIUBA/UBA.
  - Update **Structure** tree to reflect actual files (`.nojekyll`, `css/footer.css`, `img/escudo-de-armas.png`, single `docs/valentino_carmona_cv.pdf`, noting `img/og-preview.png` as planned for Release 4 / `MIS-03`).
  - Update **Design** section from `Editorial Noir / Luxury Minimal` + `EB Garamond` to the constitutional `Shadcn Dark Developer-First` visual system (`Geist` + `DM Mono`, `#0b0b0d`, `#111115`, `#f0ede8`, `#c9a96e`, `4px`/`6px` radii).
  - Update **Sections** checklist to the exact 8 active USM content sections (`[x] Hero`, `[x] About / Engineering Identity`, `[ ] Engineering Profile`, `[ ] Projects`, `[ ] Engineering Practices`, `[ ] Algorithms & Data Structures`, `[ ] Education`, `[ ] Contact`).
  - Remove outdated "Before deploying" instruction asking for `_en`/`_es` CV PDFs.

---

## Requirements Traceability Matrix (`FR-001`–`FR-013`)

| Requirement | Affected Files | Architectural Implementation | Verified By |
|---|---|---|---|
| `FR-001` | `index.html`, `css/hero.css`, `js/hero.js` | Realigned Hero kicker + statement + FIUBA/UBA credential (`>= 5.76:1`), single-delay entrance `< 1s` | `SC-001`, `SC-006` |
| `FR-002` | `index.html`, `css/hero.css` | Operational labeled GitHub, LinkedIn, Email, and `Download CV` links with accessible hit areas | `SC-001`, `SC-004`, `SC-005` |
| `FR-003` | `index.html` (`<head>`) | Updated `<title>`, `description`, `og:title`, and `og:description` aligned to Backend + AI/SDD | `SC-001`, `SC-006` |
| `FR-004` | `index.html`, `css/about.css` | Realigned `About` opening + `.about__practice` reframed from `"Currently exploring"` to applied human-supervised AI/SDD | `SC-002`, `SC-006` |
| `FR-005` | `index.html`, `css/about.css` | All technical interests integrated into `About`; zero standalone `Interests` section or `.about__interests*` selectors | `SC-002` |
| `FR-006` | `index.html` | Preserved 3 engineering pillars + motto; zero links to unpublished case studies; zero retroactive SDD claims | `SC-006` |
| `FR-007` | `index.html`, `css/footer.css` | Non-interactive `Portfolio Status` with exact 2 `Currently Available` + 6 `In Development` USM sections | `SC-003` |
| `FR-008` | `index.html` | Removed `Selected Projects`, `Personal Backend Projects`, `Interests`; zero chrome items in `Portfolio Status` | `SC-003` |
| `FR-009` | `index.html`, `css/footer.css` | `.footer__discipline` mirrors `Hero`; GitHub, LinkedIn, Email, and `Download CV` remain operational | `SC-004`, `SC-005`, `SC-006` |
| `FR-010` | `index.html`, `docs/valentino_carmona_cv.pdf` | Direct `download` links to verified single CV file in both `Hero` and `Footer`; zero nonexistent selectors | `SC-004` |
| `FR-011` | `docs/producto/PORTFOLIO_TRACEABILITY.md`, `README.md` | Synchronized `MIS-01`, `DEP-04` factual note, design decisions, file tree, design system, and 8 USM sections | `SC-004`, Gate 5 |
| `FR-012` | `index.html`, `README.md` | 100% clear, factual, professional English UI copy; zero hype, fake metrics, or false academic/employment claims | `SC-006`, Gate 1 |
| `FR-013` | `index.html`, `css/tokens.css`, `css/base.css`, `css/hero.css`, `css/about.css`, `css/footer.css` | `<main>` & heading hierarchy, WCAG 2.2 AA contrast (`>= 5.76:1` all text), keyboard focus-visible, `>= 44x44px` mobile targets, `prefers-reduced-motion`, zero overflow | `SC-005`, Gate 3 |

---

## Verification & Acceptance Testing Strategy

Full step-by-step commands, browser viewport matrices, and pass/fail rubrics live in [quickstart.md](quickstart.md). Verification covers six structured checks mapped to `SC-001`–`SC-006`, `CA-01`–`CA-04`, and all Edge Cases:

1. **Timed Hero First-Impression & Metadata Audit (`SC-001`, `CA-01`, Edge Case: Rapid scan across viewports)**: Verify in desktop (`1280x800`, `1440x900`, `1920x1080`) and mobile (`360x800`, `390x844`) viewports that full name, Backend + AI/SDD focus, FIUBA/UBA student status, and all 4 CTAs are readable in `< 30s` with zero clipping or horizontal overflow (`scrollWidth <= clientWidth`), and verify `<title>` and meta description tags.
2. **About Narrative & Deprecated Section Audit (`SC-002`, `CA-02`, Edge Case: Deprecated sections)**: Search rendered DOM and source files confirming zero occurrences of `"Currently exploring"`, `"exploring"`, `"Interests"`, `"Selected Projects"`, or `"Personal Backend Projects"`, while confirming applied human-supervised AI/SDD framing, all 7 technical focus topics, and unchanged 3 pillars + motto.
3. **Footer `Portfolio Status` & Identity Audit (`SC-003`, `CA-03`)**: Verify exact 1:1 match of the 8 active USM sections (2 `Currently Available`, 6 `In Development`) as non-interactive `<li>` items (`0` anchor tags inside `.footer__status-map`) and positioning alignment in `.footer__discipline`.
4. **CV Download & Link/Runtime Integrity (`SC-004`, `SC-005`, `CA-04`, Edge Cases: CV availability, Email behavior)**: Serve locally over HTTP, trigger `Download CV` from both `Hero` and `Footer` confirming HTTP `200`, valid PDF content (`docs/valentino_carmona_cv.pdf`), verify external URLs and `mailto:valencarmoon@gmail.com` attribute validity, and confirm `0` console errors and `0` missing static assets (excluding intentionally deferred `og:image` metadata).
5. **WCAG 2.2 AA Accessibility, Keyboard & Visual System Audit (`FR-013`, `SC-005`, Edge Case: Keyboard & AT operability)**: Traverse the entire page with `Tab`/`Shift+Tab`/`Enter`, verify visible `:focus-visible` outlines, semantic landmarks (`<main>`, `<footer>`, `<h1>`->`<h2>`->`<h3>`), computed contrast `>= 4.5:1` on every visible text element, `>= 44x44px` mobile touch targets, `prefers-reduced-motion: reduce`, absence of `EB Garamond`, and 100% token resolution through `css/tokens.css`.
6. **Editorial Truthfulness & Traceability Sync Audit (`SC-006`, `FR-011`, `FR-012`, Edge Case: Prevention of inflated claims)**: Inspect all updated UI copy against `docs/producto/evidencia-y-reglas.md` banned-word/truthfulness rules (`0` violations) and diff `docs/producto/PORTFOLIO_TRACEABILITY.md`, `README.md`, and `.nojekyll` against the live repository state.

---

## Scope Guardrails (Explicit Exclusions)

The following items are explicitly **out of scope** for `SPEC-01` and MUST NOT be planned or implemented in `/speckit-tasks`:
- Authoring or editing project cards or `projects/<slug>.html` case-study pages (`SPEC-03`–`SPEC-07`).
- Building any `In Development` sections (`Engineering Profile`, `Projects`, `Engineering Practices`, `Algorithms & Data Structures`, `Education`, `Contact`) or `Global Nav` (`SPEC-02`, `SPEC-08`–`SPEC-10`).
- Linking `About` pillars to case-study pages (`US-R2-05` / `SPEC-05`).
- Creating `img/og-preview.png` or altering the `og:image` meta tag (`MIS-03` / `US-R4-02` / `SPEC-10`).
- Turning `Portfolio Status` items into clickable links (they must remain read-only static indicators).
- Redesigning existing section layouts or replacing existing images (`valentino-carmona.png`, `about-identity.png`, `escudo-de-armas.png`).

---

## Complexity Tracking

No constitutional violations exist. All design choices strictly follow `.specify/memory/constitution.md` v1.0.0 and `.agents/skills/shadcn/SKILL.md` with zero added dependencies or architectural complexity.
