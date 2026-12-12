---
name: Valentino Carmona Engineering Portfolio
description: Shadcn Dark Developer-First — flat tonal dark surfaces, disciplined warm gold emphasis, and Geist + DM Mono typography under WCAG 2.2 AA.
colors:
  obsidian-canvas: "#0b0b0d"
  surface-raised: "#111115"
  surface-muted: "#2a2a32"
  warm-alabaster: "#f0ede8"
  slate-muted: "#8a8a96"
  graphite-hairline: "#4a4a56"
  warm-gold: "#c9a96e"
  warm-gold-dim: "rgba(201, 169, 110, 0.18)"
  warm-gold-hover: "#dbbf82"
  status-success: "#5fa87a"
  status-success-dim: "rgba(95, 168, 122, 0.14)"
  status-warning: "#d99b43"
  status-warning-dim: "rgba(217, 155, 67, 0.14)"
  status-danger: "#e07575"
  status-danger-dim: "rgba(224, 117, 117, 0.14)"
typography:
  display:
    fontFamily: "'Geist', system-ui, sans-serif"
    fontSize: "7.5rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Geist', system-ui, sans-serif"
    fontSize: "5rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Geist', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: "'Geist', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "'DM Mono', 'Courier New', monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.08em"
rounded:
  sm: "4px"
  md: "6px"
spacing:
  space-1: "0.25rem"
  space-2: "0.5rem"
  space-3: "0.75rem"
  space-4: "1rem"
  space-5: "1.25rem"
  space-6: "1.5rem"
  space-8: "2rem"
  space-10: "2.5rem"
  space-12: "3rem"
  space-16: "4rem"
  space-20: "5rem"
  space-24: "6rem"
  space-32: "8rem"
components:
  button-primary:
    backgroundColor: "transparent"
    textColor: "{colors.warm-gold}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.5rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.warm-gold}"
    textColor: "{colors.obsidian-canvas}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.5rem"
    height: "2.75rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.warm-alabaster}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1rem"
    height: "2.75rem"
  button-secondary-hover:
    backgroundColor: "transparent"
    textColor: "{colors.warm-gold}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1rem"
    height: "2.75rem"
  badge-project:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.warm-alabaster}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.75rem"
  badge-academic:
    backgroundColor: "transparent"
    textColor: "{colors.slate-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.75rem"
  card-panel:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.warm-alabaster}"
    rounded: "{rounded.md}"
    padding: "1.5rem"
---

# Design System: Valentino Carmona Engineering Portfolio

## Overview

**Creative North Star: "The Precision Technical Ledger"**

This visual system frames a backend engineering portfolio like a quiet, high-contrast instrument panel rather than a marketing showcase. Governed constitutionally by `.specify/memory/constitution.md` (Principle V) and `.agents/skills/shadcn/SKILL.md`, every surface is anchored to centralized CSS custom properties in `src/css/tokens.css` with zero frameworks, zero preprocessors, and zero build tooling. The interface recedes behind verifiable engineering evidence—architecture decisions, code artifacts, ownership matrices, and concrete metrics—using restraint, alignment, and typographic rigor to establish credibility.

Depth is expressed exclusively through three flat dark tonal steps and crisp `1px` hairlines instead of drop shadows, glows, or glassmorphism. Warm gold is reserved as a disciplined signal for primary actions, section kickers, focus rings, and flagship structural markers, while upright `Geist` prose pairs with `DM Mono` metadata to separate narrative reasoning from inspectable technical telemetry. Any departure from this Shadcn Dark Developer-First identity requires a formal constitutional amendment; `impeccable` operates strictly as an audit and refinement aid subordinate to `.agents/skills/shadcn/SKILL.md` and `src/css/tokens.css`.

**Key Characteristics:**
- Pure dark developer-first surfaces layered tonally without shadows, glows, or backdrop blur.
- Single warm-gold accent deployed sparingly for emphasis, primary action affordances, and keyboard focus.
- Upright `Geist` headings and body paired with uppercase/tracked `DM Mono` kickers, tags, and metadata.
- Non-negotiable WCAG 2.2 AA contrast across text, interactive borders, semantic status signals, and reduced-motion fallbacks.
- Strict CSS custom-property tokenization from `src/css/tokens.css` with modular per-section Vanilla CSS.

## Colors

A restrained obsidian-and-alabaster dark palette punctuated by a single muted warm gold accent and three WCAG-verified semantic status tones.

### Primary
- **Warm Gold** (`obsidian-canvas` counterpart, `--color-accent`): Primary emphasis token used sparingly for section kickers, short structural rules, primary CTA outlines and fills on hover, keyboard `:focus-visible` outlines, selection highlights (`--color-accent-dim`), active/hover states (`--color-accent-hover`), and the crisp `1px` full accent border on flagship/crown cards. Verified at `8.79:1` contrast on the base canvas.

### Neutral
- **Obsidian Canvas** (`--color-bg-base`): Deepest page surface and primary section background, plus inverted text color on filled gold primary button hover states.
- **Raised Surface** (`--color-bg-raised`): Elevated surface for core engineering cards, outreach panels, and code/diagram containers.
- **Muted Surface** (`--color-bg-muted`): Subtle container fill for project-proven technical tags, internal row dividers, and fallback button surfaces.
- **Warm Alabaster** (`--color-text-primary`): High-contrast primary ink for headings, active labels, project-proven tags, and key body copy (`16.84:1` on base).
- **Slate Muted** (`--color-text-secondary`): Subdued copy, metadata, academic-tier tags, and minimum accessible border contrast (`5.76:1` on base) for default interactive buttons and controls.
- **Graphite Hairline** (`--color-text-tertiary` / `--rule-color`): Static structural hairline borders, faded gradient section separators, and scrollbar thumbs only.

### Semantic Status
- **Status Success** (`--color-status-success` / `--color-status-success-dim`): Verified passing CI or coverage signals (`>= 4.5:1` across all three neutral surfaces).
- **Status Warning** (`--color-status-warning` / `--color-status-warning-dim`): Engineering caveats, partial states, or attention markers (`>= 4.5:1` across all three neutral surfaces).
- **Status Danger** (`--color-status-danger` / `--color-status-danger-dim`): Failure or error indicators (`>= 4.5:1` across all three neutral surfaces).

### Named Rules
**The Decorative Hairline Rule.** Graphite hairline (`--color-text-tertiary`) is strictly limited to non-interactive borders and structural dividers; it must never be used for readable text or as the sole boundary of an interactive button or control.

**The Restrained Gold Rule.** Warm gold signals hierarchy, focus, and primary action—never fill large container backgrounds or decorative gradients with it, and never rely on color alone to convey status or skill tiers.

## Typography

**Display Font:** Geist (fallback: `system-ui, sans-serif`)
**Body Font:** Geist (fallback: `system-ui, sans-serif`)
**Label/Mono Font:** DM Mono (fallback: `'Courier New', monospace`)

**Character:** Upright, tightly tracked `Geist` headings give architectural clarity without decorative serifs or italic flourishes, while `DM Mono` provides crisp technical precision for section kickers, timestamps, tags, and code artifacts.

### Hierarchy
- **Display** (`600` weight, fluid `clamp(3.5rem, 9vw, 7.5rem)` on desktop scaling down to `clamp(2.5rem, 14vw, 5rem)` on mobile, `1.05` line-height, `-0.03em` tracking): Reserved for the Hero `<h1>` identity headline.
- **Headline** (`600` weight, fluid `clamp(2.5rem, 5vw, 5rem)` up to `7.5rem` on `>= 1440px`, `1.05` line-height, `-0.03em` tracking): Major section `<h2>` headings paired with a mono kicker above and a short gold structural rule below.
- **Title** (`600` weight, `1.0625rem`–`1.75rem`, `1.2` line-height, `-0.03em` tracking): Domain card titles, subheadings, and outreach panel headers.
- **Body** (`300`–`400` weight, `0.9375rem`–`1.0625rem`, `1.5`–`1.75` line-height, `0em` tracking): Explanatory copy and engineering judgment paragraphs, constrained to `46ch`–`72ch` for comfortable scanning.
- **Label** (`300`–`500` weight, `0.6875rem`–`0.75rem`, `1.5` line-height, `0.08em`–`0.2em` tracking, uppercase in kickers/CTAs): Section kickers, tier headers, technology tags, status rows, buttons, and metadata.

### Named Rules
**The Upright Geist Rule.** All headings remain upright (`font-style: normal`) in `Geist` at weight `600`; deprecated fonts (`EB Garamond`, `Fira Code`) and unapproved third-party typefaces must not be reintroduced.

## Layout

All section interiors sit inside a single centered container (`.page`, max-width `75rem` / `1200px`) with `2rem` horizontal gutters tightening to `1.25rem` at `<= 480px`. Section backgrounds and subtle `1px` full-width gradient top rules bleed edge-to-edge while keeping inner content aligned to the `1200px` column. Vertical section cadence uses `clamp(5rem, 12vw, 8rem)` padding on desktop, collapsing to `4rem` on mobile (`<= 680px`), with `3rem` internal section flow gaps.

Desktop compositions rely on deliberate asymmetric grids rather than uniform boxes: `55fr / 45fr` in Hero (content left, dual-axis gradient-masked portrait right), a Backend Layer-Cake Bento in Engineering Profile (full-width crown card, balanced two-column core pair with internal dual-tier split, and 3-column supporting strip), and `58fr / 42fr` in Contact (logistics brief left, outreach panel right). Responsive transitions collapse cleanly across five observed breakpoints: `>= 1440px` (expanded heading scale), `<= 1024px` (stacked sub-tier columns), `<= 900px` (two- and three-column grids collapse to single column), `<= 680px` (mobile spacing, `44px` touch targets, hero portrait hidden so copy leads immediately), and `<= 480px` (narrow gutter and full-width stacked actions).

## Elevation & Depth

This system is explicitly flat by default with zero drop shadows, zero glow effects, and zero glassmorphism. Spatial hierarchy is communicated solely through surface tonal steps (`obsidian-canvas` -> `surface-raised` -> `surface-muted`), `1px` structural borders, and an ultra-subtle embedded SVG noise overlay (`opacity: 0.038`) that gives the dark canvas tactile depth without imagery or shadows. Interactive transitions use short opacity, color, and border shifts (`300ms` `--ease-out-quad`) and staggered vertical reveals (`700ms` `--ease-out-expo`, `90ms` stagger step) that disable cleanly under `prefers-reduced-motion: reduce`.

### Named Rules
**The Flat Tonal Layering Rule.** Separate surfaces with tonal steps and crisp `1px` borders—never add diffuse drop shadows, neon glows, or blurred glass panels.

## Shapes

Form language is crisp, technical, and understated with only two radii across the entire system: subtle `4px` corners (`--radius-sm`) for interactive controls, buttons, badges, inline boxes, and `:focus-visible` rings, and slightly broader `6px` corners (`--radius-md`) for cards, panels, and media frames. Structural emphasis uses `1px` solid hairlines (`--rule-width`), `1px` faded gradient horizontal rules between sections, `1px` dashed borders exclusively on academic-familiarity tags to provide non-color-only differentiation, and a crisp `1px` full warm-gold border on primary crown/flagship cards.

## Components

### Buttons
Crisp, outlined mono actions engineered for clarity and full keyboard/touch accessibility (`min-height: 2.75rem` / `44px`).
- **Shape:** Subtle `4px` radius (`--radius-sm`), `1px` border, uppercase `DM Mono` (`0.6875rem`, weight `500`, `0.08em` tracking).
- **Primary:** Transparent background with warm-gold (`--color-accent`) text and `1px` warm-gold border (`0.75rem 1.5rem` padding on Hero CV CTA; `0.5rem 1rem` in grid action bars).
- **Hover / Focus:** Primary fills solid warm gold with obsidian-canvas text (`#0b0b0d`), transitioning over `300ms` ease-out-quad; `:active` shifts to warm-gold-hover (`#dbbf82`). Global `:focus-visible` adds a `2px` warm-gold outline offset `3px`.
- **Secondary / Ghost:** Transparent background with warm-alabaster text (`--color-text-primary`) and slate-muted `1px` border (`--color-text-secondary`, ensuring >= 3:1 non-text contrast); hover and focus shift border and text to warm gold. Copy-state buttons also expose `[data-copy-state="copied"]` (gold tint fill + gold border) and `[data-copy-state="fallback"]` (muted surface fill).

### Chips
Non-color-only technical taxonomy badges separating project-proven skills from academic familiarity.
- **Style:** `DM Mono`, `0.6875rem`, weight `400`, `4px` radius, `0.25rem 0.75rem` padding.
- **Variants:** Project-proven tags use `surface-muted` background, warm-alabaster text, and solid border; Supporting-depth tags use `surface-raised` background, warm-alabaster text, and solid hairline border; Academic-familiarity tags use transparent background, slate-muted text, and a `1px` **dashed** slate-muted border paired with explicit group labels.

### Cards / Containers
Flat tonal panels with restrained internal rhythm and explicit surface hierarchy.
- **Corner Style:** `6px` radius (`--radius-md`).
- **Background:** Raised surface (`--color-bg-raised`) for Layer 01 Core Backend cards and Contact outreach panel; Base canvas (`--color-bg-base`) for Layer 02 Supporting Depth cards.
- **Shadow Strategy:** None (strict flat tonal layering).
- **Border:** `1px` solid graphite hairline (`--rule-color`), upgraded to a `1px` solid warm-gold border on the primary crown card (`.profile__card--crown`).
- **Internal Padding:** `1.5rem` (`--space-6`) on desktop core/panel cards, tightening to `1.25rem` (`--space-5`) on mobile (`<= 680px`) and supporting cards.

### Navigation
Inline mono icon-and-label action links (GitHub, LinkedIn, Email) in Hero and Footer, paired with a two-column Portfolio Status section availability map in Footer distinguishing available sections (warm-gold marker, primary text) from upcoming releases (muted marker, secondary text). Links use uppercase `DM Mono` (`0.6875rem`, `0.08em` tracking), default slate-muted text transitioning to warm gold on hover/focus, and expand to `2.75rem` minimum height on mobile (`<= 680px`).

### Signature Component: Dual-Tier Engineering Card & Outreach Panel
Core Engineering Profile cards embed a divided two-column sub-grid (`Project Experience` vs. `Academic Familiarity`) separated by a `1px` muted border so evaluators can verify honest skill tiers without reading footnotes. The Contact Outreach Panel embeds an obsidian-canvas inset email box (`4px` radius) pairing selectable monospace email text with a progressively enhanced quick-copy button and a persistent `aria-live` status region.

## Do's and Don'ts

### Do:
- **Do** consume every color, font, spacing, radius, border, and animation value through `var(--...)` custom properties from `src/css/tokens.css`.
- **Do** maintain explicit `default`, `:hover`, `:focus-visible`, and `:active` states on every interactive element, with `>= 44x44px` touch targets on mobile/touch viewports (`<= 680px`).
- **Do** pair color cues with structural or textual cues (dashed borders + explicit headings for academic tags, text labels alongside semantic status colors).
- **Do** preserve `prefers-reduced-motion: reduce` overrides on all CSS transitions, reveals, and smooth scrolling.
- **Do** verify every new color or surface combination meets WCAG 2.2 AA (`>= 4.5:1` for text, `>= 3:1` for interactive UI boundaries).

### Don't:
- **Don't** introduce CSS frameworks, Tailwind, preprocessors, bundlers, or hardcoded raw hex/pixel literals in component stylesheets when a token exists.
- **Don't** use graphite hairline (`--color-text-tertiary`, `#4a4a56`) for readable text or as the sole border of interactive buttons/controls.
- **Don't** add diffuse drop shadows, glow effects, glassmorphism, skill percentage bars, logo grids, or decorative stock imagery.
- **Don't** reintroduce deprecated fonts (`EB Garamond`, `Fira Code`) or italic styling on `Geist` headings.
- **Don't** nest interactive elements (`<a>` inside `<a>` or `<button>`) or hide essential actions behind hover-only interactions.
