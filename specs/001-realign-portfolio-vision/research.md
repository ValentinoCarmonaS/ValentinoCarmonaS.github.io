# Phase 0 Research & Codebase Audit: Realign Hero, About, and Footer to the New Product Vision

**Feature Branch**: `001-realign-portfolio-vision`  
**Date**: 2026-12-07  
**Spec**: [spec.md](spec.md)  
**Source User Story**: `US-R1-01` (Release R1 · Activity A01 · Scope: Product Vision, `F03`)

---

## 1. Current Repository Baseline Inspection

A direct inspection of the repository on branch `001-realign-portfolio-vision` established the following verified baseline facts (zero assumptions):

### 1.1 Existing Static Stack & File Inventory
- **Markup**: `index.html` (356 lines), static HTML5 document (`lang="en"`), zero frameworks or build tools.
- **Stylesheets**: Modular Vanilla CSS using BEM-like selectors:
  - `css/tokens.css` (114 lines) — centralized design tokens (`:root`).
  - `css/base.css` (145 lines) — reset, typography defaults, browser surface theming, `.page` (`max-width: 75rem` / `1200px`), `:focus-visible`, `.reveal-up`, and `prefers-reduced-motion`.
  - `css/hero.css` (303 lines) — asymmetric 2-column grid (`55fr 45fr`), portrait mask, CTA links, responsive collapse at `<= 680px`.
  - `css/about.css` (422 lines) — zig-zag media/text (`55fr 45fr`), 3-column engineering pillars, `.about__interests` sub-block, motto, responsive breakpoints at `<= 900px`, `<= 680px`, `>= 1440px`.
  - `css/footer.css` (377 lines) — three-band footer (`[A] Portfolio Status`, `[B] Identity + Links`, `[C] Heraldic Stamp`), responsive breakpoints at `<= 900px`, `<= 680px`, `<= 400px`.
- **Scripts**:
  - `js/hero.js` (47 lines) — staggered entrance animation on `.hero .reveal-up` (`data-delay` 0..5).
  - `js/scroll-reveal.js` (69 lines) — `IntersectionObserver` reveal for `section:not(.hero) .reveal-up, article:not(.hero) .reveal-up`.
  - Inline script at `index.html:351` — updates `#footer-year` dynamically from `new Date().getFullYear()` (fallback text currently `2025`).
- **Static Assets**:
  - `docs/valentino_carmona_cv.pdf` (289,333 bytes) — single existing CV PDF.
  - `img/valentino-carmona.png` (1,742,952 bytes) — Hero portrait.
  - `img/about-identity.png` (4,900,250 bytes) — About illustration.
  - `img/escudo-de-armas.png` (251,140 bytes) — Footer heraldic shield.
  - `img/og-preview.png` — does **not** exist yet (`MIS-03`, scoped to `US-R4-02` / `SPEC-10`; `<meta property="og:image">` in `index.html:15` remains untouched per Scope Boundaries).
- **Deployment Marker**:
  - `.nojekyll` — declared in both `.specify/memory/constitution.md` (Principle IV) and `README.md`, but **missing** from the repository root.

### 1.2 Functional & Content Gaps Against `spec.md` (`FR-001`–`FR-013`)
1. **Document metadata (`index.html:7-17`)**: `<title>`, `<meta name="description">`, `<meta property="og:title">`, and `<meta property="og:description">` reference only Backend Software Engineering, software design, databases, and systems engineering — missing AI-assisted development under Spec-Driven Development (SDD) (`FR-003`).
2. **Hero positioning (`index.html:38-44`)**: `.hero__kicker` (`Backend Software Engineering`) and `.hero__statement` (`Building backend systems with a focus on software design, databases, and systems engineering.`) do not yet mention AI-assisted development under Spec-Driven Development (SDD) (`FR-001`).
3. **About narrative & sub-block (`index.html:123-132`, `185-193`)**:
   - Opening statement/body omits AI-assisted development under SDD (`FR-004`).
   - Sub-block `.about__interests` still displays label `"Currently exploring"` (exploratory framing prohibited by `FR-004`, `SC-002`) and lists only two items without explicitly integrating the complete technical focus set (`software design, systems, protocols, concurrency, state, agentic AI, and SDD`) as applied practice under human supervision (`FR-004`, `FR-005`).
   - Three pillars (`01 Understand`, `02 Design`, `03 Go Deep`) and the personal motto are already intact and free of broken links or retroactive SDD attribution (`FR-006`).
4. **Footer `Portfolio Status` & identity (`index.html:213-286`)**:
   - `In Development` currently lists **8 items**, including deprecated `Selected Projects`, `Personal Backend Projects`, and `Interests`, instead of the **6 active USM items** (`Engineering Profile`, `Projects`, `Engineering Practices`, `Algorithms & Data Structures`, `Education`, `Contact`) (`FR-007`, `FR-008`).
   - `.footer__discipline` displays only `Backend Software Engineering` instead of aligning with `Hero` (`FR-009`).
5. **CV Download (`MIS-01`) Audit (`index.html:78-86`, `320-328`, `docs/`, `PORTFOLIO_TRACEABILITY.md`, `README.md`)**:
   - **Codebase state**: Both `Hero` (`.hero__cv-btn`) and `Footer` (`.footer__cv-btn`) already use native `<a href="docs/valentino_carmona_cv.pdf" download>` pointing directly to the sole real CV file (`docs/valentino_carmona_cv.pdf`). There is **no** residual bilingual dropdown HTML, CSS, or JavaScript anywhere in `index.html`, `css/hero.css`, or `js/hero.js`.
   - **Documentation drift**: `docs/producto/PORTFOLIO_TRACEABILITY.md` (`MIS-01`, lines 105–116, and the Hero design table, line 185) and `README.md` (lines 32–33, 60) still claim two nonexistent files (`valentino_carmona_cv_en.pdf`, `valentino_carmona_cv_es.pdf`) and a bilingual dropdown (`.hero__cv-dropdown`). Reconciling both documents resolves `FR-010` and `FR-011`.
6. **Additional Documentation & Runtime Discrepancies Found**:
   - `docs/producto/PORTFOLIO_TRACEABILITY.md`: header lists `Scope actual: HERO (Section 01) · ABOUT (Section 02)` (omitting `FOOTER`), and `DEP-04` (line 97) references a `.hero__scroll` `<div>` that does not exist in `index.html` or `css/hero.css`.
   - `README.md`: omits `css/footer.css` and `img/escudo-de-armas.png` from the directory tree, lists `Editorial Noir / Luxury Minimal` + `EB Garamond`, and lists the outdated 9-section checklist (`Selected Projects`, `Personal Backend Projects`, `Algorithms`).
   - `js/hero.js` (lines 33–37): sets `el.style.transitionDelay = delay + "ms"` **and** wraps `el.classList.add("is-visible")` in `setTimeout(..., delay)`, effectively doubling the entrance wait time (`delay` + `delay` + `700ms` transition -> ~1.76s until `.hero__cta` finishes revealing). Removing the redundant delay keeps the Hero entrance crisp and supports rapid `<30s` scanning (`SC-001`).

---

## 2. WCAG 2.2 AA Contrast & Accessibility Audit

### 2.1 Measured Color Contrast Ratios (`css/tokens.css`)
Relative luminance contrast ratios computed per WCAG 2.2 formula:

| Foreground Token | Hex | On `--color-bg-base` (`#0b0b0d`) | On `--color-bg-raised` (`#111115`) | WCAG 2.2 AA Normal Text (`>= 4.5:1`) |
|---|---|---|---|---|
| `--color-text-primary` | `#f0ede8` | **16.84:1** | **16.13:1** | Pass (AAA) |
| `--color-text-secondary` | `#8a8a96` | **5.76:1** | **5.52:1** | Pass (AA) |
| `--color-text-tertiary` | `#4a4a56` | **2.25:1** | **2.16:1** | **FAIL** (also fails 3:1 large text/UI) |
| `--color-accent` | `#c9a96e` | **8.79:1** | **8.42:1** | Pass (AAA) |
| `--color-accent-hover` | `#dbbf82` | **11.04:1** | **10.57:1** | Pass (AAA) |
| `#0b0b0d` on `#c9a96e` (`.hero__cv-btn:hover`) | — | **8.79:1** | — | Pass (AAA) |

### 2.2 Failing Readable Text & UI Boundary Elements Identified (`#4a4a56` on `#0b0b0d` = 2.25:1)
Seven readable text selectors and one interactive UI button boundary currently violate WCAG 2.2 AA (`FR-013`) and `.agents/skills/shadcn/SKILL.md` (`>= 4.5:1` normal text, `>= 3:1` UI boundaries; never use `--color-text-tertiary` for essential copy or interactive boundaries):
1. `.hero__credential` (`css/hero.css:169`) — mandatory FIUBA/UBA academic status (`FR-001`).
2. `.about__pillar-evidence` (`css/about.css:249`) — verifiable project evidence lines.
3. `.about__motto-text` (`css/about.css:308`) — Latin family motto in About.
4. `.footer__status-item--dev` (`css/footer.css:131`) — all 6 `In Development` section indicators (`FR-007`).
5. `.footer__location` (`css/footer.css:193`) — Buenos Aires location line.
6. `.footer__motto` (`css/footer.css:308`) — Latin family motto in Footer.
7. `.footer__copyright` (`css/footer.css:318-319`) — `#4a4a56` further degraded by `opacity: 0.6`.
8. `.footer__cv-btn` default border (`css/footer.css:245`) — `1px solid var(--color-text-tertiary)` fails WCAG 2.2 AA 1.4.11 (`>= 3:1` for interactive UI component boundaries).

### 2.3 Semantic HTML, Keyboard & Target-Size Audit
1. **Missing `<main>` landmark**: `index.html` places `<section id="hero">` and `<section id="about">` directly inside `<body>`. Wrapping both sections in `<main>` satisfies semantic landmark hierarchy (`FR-013`, `shadcn/SKILL.md`) and remains 100% compatible with `js/scroll-reveal.js` selector `section:not(.hero) .reveal-up`.
2. **Heading hierarchy in `Footer`**: `<section class="footer__status" aria-labelledby="footer-status-heading">` currently references a `<p>` element (`#footer-status-heading`) and uses `<p>` for `.footer__status-group-label`. Promoting `#footer-status-heading` to `<h2>` and group labels to `<h3>` provides valid landmark heading navigation for screen readers without altering visual typography.
3. **Interactive touch target sizing**: `.hero__link` (`css/hero.css:192`) and `.footer__link` (`css/footer.css:208`) have zero vertical padding (~16px height), failing both WCAG 2.2 AA 2.5.8 Target Size (Minimum `24x24px`) and the `shadcn/SKILL.md` mobile touch-target standard (`>= 44x44px`). Adding comfortable inline/block padding and `min-height: 44px` on touch/mobile viewports (plus `min-height: 44px` or compliant hit area on `.hero__cv-btn` and `.footer__cv-btn`) guarantees accessible pointer, touch, and keyboard operability (`FR-013`, `SC-005`).
4. **Interactive states**: `.hero__link`, `.hero__cv-btn`, `.footer__link`, and `.footer__cv-btn` must define explicit `default`, `hover`, `focus-visible`, and `active` states using centralized tokens from `css/tokens.css`.
5. **Reduced motion & zero overflow**: `css/base.css` already honors `@media (prefers-reduced-motion: reduce)` and `.page` caps width at `75rem` with safe gutters. Verification must confirm zero horizontal overflow across `360px`, `390px`, `768px`, `1280px`, `1440px`, and `1920px`, particularly with the slightly longer realigned Hero kicker and Footer discipline text.

---

## 3. Architectural & Design Decisions (Resolved via Codebase Audit + `grill-me`)

### Decision 1 — Constitutional Visual System Migration (`EB Garamond` -> `Geist` + Radii Tokens)
- **Decision**: Execute the `SPEC-01` migration mandated by `.specify/memory/constitution.md` (Principle V), `.agents/skills/shadcn/SKILL.md`, and `docs/producto/PORTFOLIO_TRACEABILITY.md`:
  - Remove `EB Garamond` from the Google Fonts `<link>` in `index.html` (retain only `Geist:wght@300;400;500;600` and `DM+Mono:wght@300;400;500`).
  - Remove `--font-editorial` from `css/tokens.css`, migrate `h1`–`h6` in `css/base.css` and display elements (`.hero__name`, `.about__heading`, `.about__statement`, `.about__pillar-statement`, `.footer__name`) to `var(--font-sans)` (`Geist`) with `font-style: normal`, establishing hierarchy via scale, weight (`--weight-medium` / `--weight-semibold`), and `--tracking-tight`.
  - Add `--radius-sm: 4px` and `--radius-md: 6px` to `css/tokens.css`, applying `var(--radius-sm)` to `.hero__cv-btn`, `.footer__cv-btn`, and `:focus-visible`, and `var(--radius-md)` to `.about__media` (removing stray raw `2px` border-radius literals).
- **Rationale**: Prevents browser-synthesized faux italics on `Geist` (since upright weights only are loaded), enforces constitutional Principle V compliance from `SPEC-01` onward, and aligns component geometry without redesigning section layouts.
- **Alternatives considered**:
  - Loading `Geist` italic variants from Google Fonts — rejected to avoid diverging from the `shadcn` upright developer-first typography spec.
  - Deferring `--radius-sm`/`--radius-md` tokens — rejected because `PORTFOLIO_TRACEABILITY.md` and `shadcn/SKILL.md` explicitly schedule both tokens for `SPEC-01`.

### Decision 2 — WCAG 2.2 AA Contrast Remediation Strategy
- **Decision**: Restrict `--color-text-tertiary` (`#4a4a56`, 2.25:1) exclusively to decorative rules, hairline dividers, and non-interactive borders (`--rule-color`, `.about__motto-rule`, `.footer__status-map` border, etc.). Promote all seven readable text selectors (`.hero__credential`, `.about__pillar-evidence`, `.about__motto-text`, `.footer__status-item--dev`, `.footer__location`, `.footer__motto`, `.footer__copyright` — also removing `opacity: 0.6` on copyright) and the interactive `.footer__cv-btn` default border to `var(--color-text-secondary)` (`#8a8a96`, **5.76:1**, transitioning to `var(--color-accent)` on hover/focus and `var(--color-accent-hover)` on active). Elevate `.footer__status-item--available` text from `--color-text-secondary` to `var(--color-text-primary)` (`#f0ede8`, **16.84:1**) so `Currently Available` (primary text + gold checkmark) remains visually distinct from `In Development` (secondary text + secondary circle).
- **Rationale**: Achieves full WCAG 2.2 AA compliance (`>= 5.76:1` on every readable label) using existing canonical tokens with zero extra color tokens and preserves clear two-tier visual hierarchy inside `Portfolio Status`.
- **Alternatives considered**:
  - Introducing a new `--color-text-muted` token (`~#787886`, ~4.6:1) — rejected due to narrower AA safety margin and unnecessary token proliferation.
  - Brightening `--color-text-tertiary` globally — rejected because `--rule-color` consumes `--color-text-tertiary`, which would make hairline dividers overly bright and harsh.

### Decision 3 — Positioning Copy Distribution & Semantic Renaming in `About`
- **Decision**:
  - Surface the realigned positioning (`Backend Software Engineering` + `AI-assisted development under Spec-Driven Development (SDD)`) consistently across:
    - `<title>` and `og:title`: `Valentino Carmona · Backend Software Engineering & AI-Assisted SDD`
    - `<meta name="description">` and `og:description`: concise factual summary mentioning Backend Software Engineering, software design, databases, systems, and AI-assisted development under Spec-Driven Development (SDD), as an undergraduate Computer Engineering student at FIUBA/UBA.
    - `Hero` `.hero__kicker`: `Backend Software Engineering · AI-Assisted SDD`
    - `Hero` `.hero__statement`: concise statement articulating backend systems (software design, databases, systems engineering) and AI-assisted development under Spec-Driven Development (SDD).
    - `Footer` `.footer__discipline`: `Backend Software Engineering · AI-Assisted SDD` (exact mirror of `Hero`).
  - Refactor the `About` opening narrative (`about__statement` and `about__body`) to incorporate AI-assisted development under SDD alongside systems design and runtime fundamentals (`software design, systems, protocols, concurrency, and state`).
  - Rename the dedicated sub-block below the three pillars in `index.html` and `css/about.css` from `.about__interests*` to `.about__practice*`, updating the visible label from `"Currently exploring"` to `"Applied Practice & Technical Focus"` and explicitly framing SDD and agentic AI as applied methodological practice under human supervision alongside the integrated technical focus areas. Clean up unused legacy selectors (`.about__section-label`, `.about__motto-text em`) in `css/about.css`.
- **Rationale**: Guarantees `<30s` positioning recognition on both desktop and mobile (`SC-001`), maintains Hero/Footer symmetry (`FR-009`), removes all exploratory wording and any residual `"interests"` naming in both UI and code (`FR-004`, `FR-005`, `SC-002`), and preserves strict truthfulness (`FR-012`, `SC-006`).
- **Alternatives considered**:
  - Keeping `.hero__kicker` as `"Backend Software Engineering"` only and placing SDD solely in `.hero__statement` — rejected because recruiters scanning kickers/subtitles in `<10s` benefit from seeing the SDD differentiator immediately in both `Hero` and `Footer`.
  - Preserving `.about__interests*` class names — rejected to avoid code-level semantic drift after eliminating the standalone `Interests` section.

### Decision 4 — Repository Consistency & Runtime Timing Fixes Included in `SPEC-01`
- **Decision**:
  1. Create an empty `.nojekyll` file in the repository root to satisfy Constitution Principle IV and `README.md`.
  2. Fix the double-delay bug in `js/hero.js` (apply inline `el.style.transitionDelay = delay + "ms"` and add `.is-visible` inside a double `requestAnimationFrame` so initial `.reveal-up` paint is never coalesced and each item waits `delay` once rather than `2 * delay`), and update the `#footer-year` static fallback in `index.html` from `2025` to `2026`.
  3. Synchronize both `docs/producto/PORTFOLIO_TRACEABILITY.md` (reconciling `MIS-01` to single-file direct download of `docs/valentino_carmona_cv.pdf`, updating scope header to `HERO · ABOUT · FOOTER`, correcting the factual note on `DEP-04` regarding `.hero__scroll` while keeping it `EN_ESPERA` for `US-R4-01`, and recording all `SPEC-01` design/accessibility/typography decisions) and `README.md` (realigned positioning, `Geist` + `DM Mono` `shadcn` dark system, accurate file tree including `css/footer.css`, `img/escudo-de-armas.png`, `.nojekyll`, single `docs/valentino_carmona_cv.pdf`, and the 8 active USM sections).
- **Rationale**: Eliminates documented repository inconsistencies before `SPEC-02` begins and improves perceived Hero load responsiveness without altering architecture or adding dependencies.
- **Alternatives considered**:
  - Deferring `.nojekyll` and `js/hero.js` timing fix to Release 4 — rejected because `.nojekyll` is already claimed in `README.md` and the constitution, and the `js/hero.js` double-delay directly impacts the Hero first-impression speed (`SC-001`).

---

## 4. Applicability of Phase 1 Artifacts

- **`research.md`**: Included (this document) — captures verified codebase inspection, `MIS-01` audit, WCAG 2.2 AA contrast calculations, and resolved design decisions.
- **`quickstart.md`**: Included — provides the runnable local serving and end-to-end validation protocol covering `SC-001`–`SC-006`, `CA-01`–`CA-04`, all Edge Cases, WCAG 2.2 AA, and documentation consistency.
- **`data-model.md` and `contracts/`**: Explicitly omitted — this repository is a dependency-free static HTML5/Vanilla CSS/Vanilla JS website with zero backend, database persistence, or external API interfaces. Content slots and DOM contracts are fully captured inside `plan.md`.
