# Valentino Carmona — Portfolio

**Live:** [valentinocarmonas.github.io](https://valentinocarmonas.github.io/)

Personal portfolio of Valentino Carmona — Computer Engineering student at FIUBA/UBA, focused on Backend Software Engineering and AI-assisted development under Spec-Driven Development (SDD).

## Stack

- HTML5 · Vanilla CSS · Vanilla JavaScript
- No frameworks. No build tools. No dependencies.
- Hosted on GitHub Pages (`main` / root).

## Structure

```
.
├── index.html          # Entry point
├── .nojekyll           # Disables Jekyll on GitHub Pages
├── css/
│   ├── tokens.css      # Design system tokens (colors, type, spacing, radii)
│   ├── base.css        # Reset, browser surfaces, .page container, reveal classes
│   ├── hero.css        # Hero section styles
│   ├── about.css       # About / Engineering Identity section styles
│   ├── profile.css     # Engineering Profile section styles
│   ├── education.css   # Education & Languages section styles
│   ├── contact.css     # Contact & Availability section styles
│   └── footer.css      # Footer and Portfolio Status styles
├── js/
│   ├── hero.js         # Staggered reveal animation (vanilla, no deps)
│   ├── scroll-reveal.js  # Intersection Observer reveal for all sections
│   └── contact.js      # Progressive quick-copy email behavior (vanilla, no deps)
├── img/
│   ├── valentino-carmona.png   # Professional portrait (Hero)
│   ├── about-identity.png      # Illustration (About section)
│   ├── escudo-de-armas.png     # Family coat of arms (Footer)
│   └── og-preview.png          # Social preview image (planned for Release 4)
└── docs/
    └── valentino_carmona_cv.pdf   # Single verified CV (direct download)
```

## Design

**Shadcn Dark Developer-First**

- Background: `#0b0b0d`
- Accent: `#c9a96e` (warm gold)
- Headings, body & UI font: Geist (upright)
- Label & metadata font: DM Mono
- Geometry: `4px` (`--radius-sm`) on buttons/controls, `6px` (`--radius-md`) on panels/media, `1px` borders

## Sections (in progress)

- [x] Hero
- [x] About / Engineering Identity
- [x] Engineering Profile
- [ ] Projects
- [ ] Engineering Practices
- [ ] Algorithms & Data Structures
- [x] Education
- [x] Contact

## Before deploying

1. Verify `docs/valentino_carmona_cv.pdf` is up to date
2. Add `og-preview.png` (1200×630) into `img/` (planned for Release 4)
3. Push `main` → GitHub Pages auto-deploys

## License

All rights reserved. Source visible for reference only.