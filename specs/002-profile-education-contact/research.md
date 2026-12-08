# Phase 0 Research & Codebase Audit: Engineering Profile, Education, and Contact Sections (`SPEC-02`)

**Feature Branch**: `002-profile-education-contact`  
**Date**: 2026-12-08  
**Spec**: [spec.md](spec.md)  
**Source User Stories**: `US-R1-02`, `US-R1-03`, `US-R1-04` (Release R1 · Activities `A02`, `A06` · Scope: `F02` evidence foundation, Transparency `Es / No Es / Hace / No Hace`, resolution of `DEP-03`)

---

## 1. Current Repository Baseline Inspection (Post-`SPEC-01`)

A direct inspection of the repository on branch `002-profile-education-contact` (immediately after closing `001-realign-portfolio-vision`) established the following verified baseline facts:

### 1.1 Existing Static Stack & File Inventory
- **Markup**: `index.html` (365 lines), static HTML5 document (`lang="en"`), `<main id="main-content">` wrapping `#hero` and `#about`, followed by `<footer class="footer" id="footer">`.
- **Stylesheets**: Modular Vanilla CSS with BEM-like naming consuming centralized variables from `css/tokens.css`:
  - `css/tokens.css` (116 lines) — canonical dark developer-first tokens (`--color-bg-base: #0b0b0d`, `--color-bg-raised: #111115`, `--color-bg-muted: #2a2a32`, `--color-text-primary: #f0ede8`, `--color-text-secondary: #8a8a96`, `--color-text-tertiary: #4a4a56`, `--color-accent: #c9a96e`, `--color-accent-dim`, `--color-accent-hover: #dbbf82`, `--font-sans: 'Geist'`, `--font-mono: 'DM Mono'`, `--radius-sm: 4px`, `--radius-md: 6px`, `--page-width: 75rem`, spacing scale `--space-1`..`--space-32`).
  - `css/base.css` (146 lines) — reset, upright `Geist` heading defaults (`h1`–`h6`), `.page` centered container (`1200px` with responsive gutters `2rem` / `1.25rem` at `<= 480px`), `:focus-visible` (`2px solid var(--color-accent)` + `3px` offset + `--radius-sm`), `.reveal-up` / `.reveal-up.is-visible`, and `@media (prefers-reduced-motion: reduce)`.
  - `css/hero.css` (325 lines), `css/about.css` (407 lines), `css/footer.css` (397 lines) — responsive breakpoints aligned around `<= 900px` (tablet), `<= 680px` (mobile), `<= 400px`/`480px` (narrow mobile), and `>= 1440px` (large desktop).
- **Scripts**:
  - `js/hero.js` (50 lines) — single-delay double-`rAF` entrance reveal for `.hero .reveal-up`.
  - `js/scroll-reveal.js` (69 lines) — shared `IntersectionObserver` (`threshold: 0.12`, `rootMargin: "0px 0px -40px 0px"`) automatically observing `section:not(.hero) .reveal-up, article:not(.hero) .reveal-up` (one-shot unobserve, staggered via `data-delay` at `80ms` steps).
  - **Scroll-reveal constraint discovered**: Because `threshold: 0.12` requires 12% of an observed element's height to intersect the viewport, `.reveal-up` MUST be placed on individual compact blocks (section header, individual domain cards, education panels, contact columns) rather than on tall multi-card parent containers so mobile viewports (`360px`–`390px`) trigger reveals reliably without elements staying invisible.
- **Deployment & Static Assets**:
  - `.nojekyll` exists at repository root.
  - `docs/valentino_carmona_cv.pdf` (single verified CV) is already linked directly from `#hero` and `#footer` (`MIS-01` resolved).
- **Documentation State Requiring Synchronization (`FR-014`, `FR-015`)**:
  - `index.html` (`#footer` `.footer__status-map`, lines 238–286): currently shows 2 `Currently Available` (`Hero`, `About / Engineering Identity`) and 6 `In Development` (`Engineering Profile`, `Projects`, `Engineering Practices`, `Algorithms & Data Structures`, `Education`, `Contact`). Must transition to 5 `Currently Available` and 3 `In Development` as non-interactive indicators.
  - `docs/producto/PORTFOLIO_TRACEABILITY.md`: header currently lists `Scope actual: HERO (Section 01) · ABOUT (Section 02) · FOOTER` (`2026-12-07`), and `DEP-03 -- CONTACT` remains `EN_ESPERA` (including an obsolete option suggesting Formspree). Must mark `DEP-03` as `RESUELTO`, log design decisions for `Engineering Profile`, `Education`, and `Contact`, update the `FOOTER` table, and document the deferred extended technical documentation view (`Documentation UI with Persistent Sidebar Navigation`, Release 3 / `SPEC-08`).
  - `docs/producto/evidencia-y-reglas.md` (line 35): `Tooling & Testing` currently lists `Git, Docker, GitHub Actions (CI), Postman, Swagger UI, JUnit 5, JaCoCo, Cucumber, Jest, Supertest, pytest, Codecov` — missing `Spec Kit`. Must add `Spec Kit` while leaving the remaining master verified inventory untouched.
  - `README.md` (lines 19–56): directory tree omits `css/profile.css`, `css/education.css`, `css/contact.css`, `js/contact.js`, and the `Sections` checklist has only `Hero` and `About / Engineering Identity` checked.

---

## 2. WCAG 2.2 AA Contrast, Surface Ladder & Accessibility Audit

### 2.1 Measured Color Contrast Ratios (`css/tokens.css`)
Exact relative luminance contrast ratios computed per WCAG 2.2 formula across all three surface tokens:

| Foreground Token | Hex | On `--color-bg-base` (`#0b0b0d`) | On `--color-bg-raised` (`#111115`) | On `--color-bg-muted` (`#2a2a32`) | WCAG 2.2 AA Verdict (`>= 4.5:1` normal text) |
|---|---|---|---|---|---|
| `--color-text-primary` | `#f0ede8` | **16.84:1** (AAA) | **16.13:1** (AAA) | **12.19:1** (AAA) | Pass on all three surfaces |
| `--color-text-secondary` | `#8a8a96` | **5.76:1** (AA) | **5.52:1** (AA) | **4.17:1** (**FAIL**) | Pass on `base` & `raised`; **MUST NOT** be placed on `muted` |
| `--color-text-tertiary` | `#4a4a56` | **2.25:1** (FAIL) | **2.16:1** (FAIL) | **1.63:1** (FAIL) | Strictly decorative hairlines / non-interactive borders only |
| `--color-accent` | `#c9a96e` | **8.79:1** (AAA) | **8.42:1** (AAA) | **6.36:1** (AA) | Pass on all three surfaces |
| `--color-accent-hover` | `#dbbf82` | **11.04:1** (AAA) | **10.57:1** (AAA) | **7.99:1** (AAA) | Pass on all three surfaces |
| `--color-bg-base` on `--color-accent` | `#0b0b0d` / `#c9a96e` | **8.79:1** (AAA) | — | — | Pass (solid gold hover/active button state) |
| `--color-bg-base` on `--color-accent-hover` | `#0b0b0d` / `#dbbf82` | **11.04:1** (AAA) | — | — | Pass (active pressed button state) |

### 2.2 Critical Contrast Finding for Tag & Interactive Control Design
1. **Academic Familiarity Tag Trap Avoided**: Placing `--color-text-secondary` (`#8a8a96`) inside a `--color-bg-muted` (`#2a2a32`) badge produces **`4.17:1`**, failing WCAG 2.2 AA (`4.5:1`). To guarantee full AA compliance while preserving an unmistakable visual difference between tiers:
   - `Project Experience` tags use `--color-text-primary` on `--color-bg-muted` (**`12.19:1`** AAA) with a crisp solid border.
   - `Academic Familiarity` tags use `--color-text-secondary` on a **transparent** background inside the `--color-bg-raised` card (**`5.52:1`** AA) with a `1px dashed var(--color-text-secondary)` border (**`5.52:1`**).
   - `Supporting Depth` tags use `--color-text-primary` on `--color-bg-raised` (**`16.13:1`** AAA) with a `1px solid var(--rule-color)` border.
2. **Interactive Boundary Contrast (WCAG 2.2 AA 1.4.11 — `>= 3:1`)**:
   - Non-interactive card containers and dividers MAY use `var(--rule-color)` (`--color-text-tertiary`, matching `.about__media` and `.about__pillars`).
   - Interactive controls in `#contact` (`Copy email` button, `Send Email` link button, `LinkedIn` link button) MUST use `var(--color-accent)` (**`8.42:1`** on raised) or `var(--color-text-secondary)` (**`5.52:1`** on raised) for default borders — never `var(--color-text-tertiary)` (`2.16:1`).
3. **Non-Color-Only Tier Differentiation (`FR-003`, `FR-017`)**:
   - Inside `Databases` and `Languages`, `Project Experience` and `Academic Familiarity` are separated simultaneously by: (a) explicit semantic sub-headings (`Project Experience` vs. `Academic Familiarity`), (b) dedicated spatial columns/blocks separated by a hairline divider, (c) distinct container geometry (solid elevated fill vs. transparent dashed border), and (d) distinct text luminance — ensuring screen readers, keyboard users, and color-blind evaluators never rely on color alone.
4. **Target Sizing & Dynamic Feedback (`FR-011`, `FR-017`)**:
   - All interactive controls in `#contact` (`Copy email`, `Send Email`, `LinkedIn`) enforce `min-height: 2.75rem` (`44px`) so both desktop (`>= 24x24px` WCAG 2.2 AA 2.5.8) and mobile (`>= 44x44px` `shadcn/SKILL.md`) touch/pointer targets pass unconditionally.
   - Quick-copy feedback uses a dedicated, persistent DOM element with `role="status"` and `aria-live="polite"` (rendered empty at rest and populated on copy or fallback) so screen readers reliably announce state changes without interrupting current speech or shifting focus unexpectedly.

---

## 3. Architectural & Design Decisions (Resolved via Codebase Audit + `/grill-me`)

### Decision 1 — `#profile` (`Engineering Profile`) Visual Architecture: Backend Layer-Cake Bento
- **Decision**: Implement a two-layer **Backend Layer-Cake Bento** layout inside `.page` (`1200px` max-width) for `#profile`:
  - **Layer 01 — `Core Backend`** (elevated `--color-bg-raised` panels, `6px` `--radius-md`, `1px` hairline border):
    - **Full-width crown module (`Backend & APIs`)**: 12-column desktop horizontal grid (`6 cols` title + judgment sentence left | `6 cols` curated tags right) with a `2px` `--color-accent` left structural accent border, anchoring Backend & APIs visually as the candidate's primary specialization.
    - **Paired `50% / 50%` row (`Databases` and `Languages`)**: Equal-width elevated cards beneath the crown, each featuring an internal 2-column sub-grid (`Project Experience` left | `Academic Familiarity` right, separated by a `1px` vertical hairline on desktop/tablet and a horizontal hairline on narrow mobile). Giving these two dual-tier domains 50% width each prevents tag crowding and makes the practical-vs-academic boundary immediately scannable in `< 45 seconds` (`SC-001`).
  - **Layer 02 — `Supporting Depth`** (recessed `--color-bg-base` panels, `6px` `--radius-md`, `1px` hairline border):
    - **3-column foundation strip** (`Systems & Networking`, `Software Engineering & SDD`, `Tooling & Testing`) directly underneath Core Backend, collapsing to `2` or `1` column smoothly on tablet/mobile (`<= 900px`).
- **Rationale**: Mirrors how backend engineers visually diagram a layered stack, solves the real content-density asymmetry (dual-tier `Databases` and `Languages` receive twice the horizontal space of single-tier domains), communicates the two-tier Backend-centered hierarchy instantly without skill bars, and strictly conforms to `.agents/skills/shadcn/SKILL.md` (`#0b0b0d` -> `#111115` -> `#2a2a32`, `6px`/`4px` radii, `1px` hairlines, zero diffuse shadows).
- **Alternatives considered**:
  - Two identical 3-column bands — rejected during `/grill-me` review because cramped 1/3-width cards squeezed the dual-tier `Languages` and `Databases` sub-groups.
  - Zero-card horizontal specification ledger — evaluated via interactive visual prototype (`propuestas-layout-profile.html`); strong scannability, but Layer-Cake Bento offered clearer visual prominence for Backend & APIs and cleaner side-by-side practical/academic separation.
  - Sticky left rail + stacked right column — evaluated via prototype; rejected in favor of full `.page` width utilization and stronger two-tier layer balance.

### Decision 2 — Evolutionary Section Header Anatomy (Zero Fragile Numeric Prefixes)
- **Decision**: Use a consistent editorial section header across `#profile`, `#education`, and `#contact` composed of:
  - Top full-width hairline gradient separator (`::before`, mirroring `.about::before` and `.footer::before`) + subtle `.grain` overlay matching `#hero` and `#about`.
  - Descriptive `DM Mono` uppercase kicker in `--color-accent` **without** numeric prefixes (`Technical Stack`, `Academic Background`, `Availability & Outreach`).
  - Upright `Geist` `<h2>` section heading (`Engineering Profile`, `Education`, `Contact`) with matching `id="*-heading"` linked via `aria-labelledby` on each `<section>`.
  - Warm gold structural rule (`clamp(3rem, 8vw, 5rem)`, `1px` height, `--color-accent`), echoing `.hero__rule` and `.about__rule`.
- **Rationale**: In Release R1, USM sections `04 Projects`, `05 Engineering Practices`, and `06 Algorithms & Data Structures` are not yet live. Omitting numeric prefixes on section headers prevents awkward numbering jumps (`03 -> 07 -> 08`) in R1 and avoids renumbering drift when Releases R2 and R3 insert sections between `#profile` and `#education`.
- **Alternatives considered**:
  - Final USM numbers (`03`, `07`, `08`) — rejected because missing numbers `04–06` confuse evaluators in R1.
  - Sequential R1 numbers (`03`, `04`, `05`) — rejected due to guaranteed maintenance drift in R2/R3.

### Decision 3 — Asymmetric Two-Column Layouts for `#education` and `#contact`
- **Decision**: Use an asymmetric `60fr / 40fr` two-column desktop grid (collapsing to `1fr` at `<= 900px`) inside both `#education` and `#contact`:
  - **`#education`**:
    - Left (`60fr`) elevated `--color-bg-raised` panel (`6px` radius, `1px` hairline): University Formation (`Computer Engineering`, `FIUBA / UBA — Faculty of Engineering, University of Buenos Aires`, explicit status badge `2022 – Present · In progress`, concise engineering foundations synthesis paragraph + 5 structured mono foundation labels: `Software Design`, `Algorithms & Data Structures (ADTs)`, `Databases`, `Systems`, `Software Engineering`).
    - Right (`40fr`) elevated `--color-bg-raised` panel (`6px` radius, `1px` hairline): `Languages` (`Spanish` labeled `Native`, separated by a hairline rule from `English` described strictly through observable facts — daily technical reading & audiovisual consumption without subtitles, daily programming in English, functional writing & conversation in active practice — with zero CEFR claims).
  - **`#contact`**:
    - Left (`58fr`) logistics brief on `--color-bg-base` (clean structured presentation for `< 20s` scanning per `SC-004`): Availability header badge (`Open to Early Career Opportunities`), concise opening line, and a semantic `<dl>` definition list covering `Target Roles`, `Location & Modality`, `Preferred Channel`, and `Response Time`.
    - Right (`42fr`) elevated Outreach Action Panel (`--color-bg-raised`, `6px` radius, `1px` hairline): plainly displayed monospace email (`valencarmoon@gmail.com`) in an inset copy box with the `Copy email` button, dedicated `aria-live="polite"` feedback slot directly beneath, and two native action links (`Send Email` via `mailto:` and `LinkedIn` profile link) — excluding phone number, contact forms, GitHub, and `Download CV` (`FR-012`).
- **Rationale**: Matches the natural information weight of each section (University formation and Contact logistics carry slightly denser narrative than Languages and native Outreach controls), mirrors the asymmetric visual balance established in `#hero` and `#about` (`55fr 45fr`), avoids dead vertical whitespace on desktop/ultrawide, and stacks cleanly on mobile with zero horizontal overflow.
- **Alternatives considered**:
  - Symmetric `50/50` split — rejected because `Languages` and the Outreach action card are naturally tighter than `FIUBA` and the 4-row Contact logistics brief.
  - Full-width single-column stack for `#education` — rejected because it creates unnecessary vertical scroll for a compact section (`US-R1-03` size `S`).

### Decision 4 — Zero-New-Token Feedback Palette & Progressive Clipboard JS (`js/contact.js`)
- **Decision**:
  - **Tokens**: Add **zero** new color tokens to `css/tokens.css`. Style the `Copy email` active confirmation state (`Email copied`) using existing `--color-accent` (`#c9a96e`) border/text/icon and `--color-accent-dim` (`rgba(201, 169, 110, 0.18)`) subtle fill — yielding an exact alpha-composited contrast of **`6.60:1`** on `--color-bg-base` (`#0b0b0d`, inside `.contact__email-box`) and **`6.16:1`** on `--color-bg-raised` (`#111115`, e.g., `.education__status`), while `.contact__copy-status` text uses `--color-accent` directly on `--color-bg-raised` (**`8.42:1`** AAA). Style the manual-copy fallback state using `--color-text-primary` (`16.13:1` on raised) with a `1px solid var(--color-text-secondary)` notice strip.
  - **Behavior (`js/contact.js`, IIFE `"use strict"`, zero dependencies)**:
    - Progressive enhancement: `#contact-copy-btn` carries the HTML `hidden` attribute by default in `index.html` and is revealed (`button.hidden = false`) when `js/contact.js` initializes. If JS is disabled, zero dead controls are rendered while the visible email address (`valencarmoon@gmail.com`), `Send Email` (`mailto:`), and `LinkedIn` links remain 100% functional.
    - Primary path: call `navigator.clipboard.writeText(email)` when `navigator.clipboard && typeof navigator.clipboard.writeText === "function"` and `window.isSecureContext !== false`.
    - Confirmation & Timer Reset (`FR-011`, `SC-005`): track a monotonic `copySeq` invocation counter plus single `resetTimerId` and `announceRafId` handles. On success (ignoring stale Promise resolutions via `copySeq`), clear any active reset timer inside the async callback before scheduling `COPY_RESET_MS = 2500`, update button state (`data-copy-state="copied"`, label `"Email copied"`), and populate the persistent `aria-live="polite"` element (`"Email address copied to clipboard: valencarmoon@gmail.com"`). On rapid repeated clicks, cancelling previous timers and pending `rAF` callbacks guarantees zero leaked timers, zero stacked notices, and a clean reset `~2.5s` after the final activation.
    - Direct Manual-Copy Fallback (`SC-005`, Edge Case): if `navigator.clipboard` is unavailable, context is non-secure, or `writeText()` rejects (e.g., clipboard permission denied), do **not** fall back to deprecated `document.execCommand("copy")` and do **not** throw an unhandled error. Instead, clear any active reset timer, attempt a guarded `window.getSelection()` / `Range` text selection on the visible email element (`try/catch`), set `data-copy-state="fallback"`, and announce `"Automatic copy unavailable. Select and copy valencarmoon@gmail.com above, or use Send Email."` in the `aria-live="polite"` status region. Leave fallback guidance persistent until the next user activation (or page reload) so keyboard and screen-reader users are never rushed while copying manually (WCAG 2.2 SC 2.2.1), keeping the direct `mailto:` and `LinkedIn` links unaffected.
- **Rationale**: Preserves the ultra-restrained dark + warm gold visual system without introducing ad-hoc green/amber colors, avoids brittle/deprecated `execCommand` behavior, and makes both clipboard-enabled and clipboard-restricted test scenarios 100% deterministic in DevTools and Playwright.
- **Alternatives considered**:
  - Adding `--color-status-success` / `--color-status-warning` tokens — rejected via `/grill-me` to preserve monochrome + warm gold discipline.
  - Intermediate `document.execCommand("copy")` fallback — rejected because it is deprecated, inconsistent across modern permission-restricted sandboxes, and complicates deterministic fallback testing under `SC-005`.

### Decision 5 — Curated Copy & Deferred Extended Documentation View (`FR-002`, `FR-005`, `FR-015`, `FR-016`)
- **Decision**:
  - Lock canonical, hype-free, project-name-free English copy in `plan.md` for all six `Engineering Profile` engineering judgment statements (`FR-004`, `FR-005`), `Education` foundations and `English` observable facts (`FR-007`–`FR-009`), and `Contact` differential value brief (`FR-010`).
  - Keep `Engineering Profile` strictly free of project citations or case-study links in `SPEC-02` (`FR-005`, deferred to `US-R3-07`).
  - Record the deferred `Documentation UI with Persistent Sidebar Navigation` page (aligned with `Archivos Granulares` distillation in Release 3 / `SPEC-08`) inside `docs/producto/PORTFOLIO_TRACEABILITY.md` without introducing any dead link or placeholder UI in `index.html`.
- **Rationale**: Guarantees `0` hype violations (`SC-007`), `0` broken links (`SC-002`), and full traceability continuity (`SC-006`) before `/speckit-tasks` begins.

---

## 4. Applicability of Phase 1 Artifacts

- **`research.md`**: Included (this document) — captures post-`SPEC-01` codebase baseline, exact WCAG 2.2 AA contrast calculations across all three surfaces, `scroll-reveal.js` mobile threshold finding, and all resolved architectural/UX decisions.
- **`plan.md`**: Included — translates `FR-001`–`FR-017` into concrete HTML semantic structure, modular CSS architecture (`css/profile.css`, `css/education.css`, `css/contact.css`), progressive JS module (`js/contact.js`), `#footer` update, documentation synchronization, and requirements traceability.
- **`quickstart.md`**: Included — provides deterministic PowerShell static scans, local HTTP preview commands, browser/Playwright acceptance scenarios (including clipboard-granted, rapid-click, and clipboard-denied tests), WCAG 2.2 AA & responsive checks, and traceability closure verification mapped to `SC-001`–`SC-007`.
- **`data-model.md` and `contracts/`**: Explicitly omitted — this repository is a dependency-free static HTML5/Vanilla CSS/Vanilla JS website with zero database persistence, backend state, or external API contracts. All DOM/CSS/JS state contracts and content schemas are captured directly in `plan.md`.
