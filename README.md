# Valentino Carmona — Portfolio

**Live:** [valentinocarmonas.github.io](https://valentinocarmonas.github.io/)

Personal portfolio of Valentino Carmona — Computer Engineering student at FIUBA/UBA, focused on Backend Software Engineering and AI-assisted development under Spec-Driven Development (SDD).

## Stack

- HTML5 · Vanilla CSS · Vanilla JavaScript (isolated under `src/`)
- No frameworks. No build tools. No dependencies.
- Hosted on GitHub Pages via `.github/workflows/deploy-pages.yml` (publishes `src/` directly).

## Structure

```
.
├── src/                                  # Website source code (published root on GitHub Pages)
│   ├── index.html                        # Entry point
│   ├── .nojekyll                         # Disables Jekyll processing
│   ├── css/
│   │   ├── tokens.css                    # Design system tokens (colors, status, type, spacing, radii)
│   │   ├── base.css                      # Reset, browser surfaces, .page container, reveal classes
│   │   ├── hero.css                      # Hero section styles
│   │   ├── about.css                     # About / Engineering Identity section styles
│   │   ├── profile.css                   # Engineering Profile section styles
│   │   ├── education.css                 # Education & Languages section styles
│   │   ├── contact.css                   # Contact & Availability section styles
│   │   └── footer.css                    # Footer and Portfolio Status styles
│   ├── js/
│   │   ├── hero.js                       # Staggered reveal animation (vanilla, no deps)
│   │   ├── scroll-reveal.js              # Intersection Observer reveal for all sections
│   │   └── contact.js                    # Progressive quick-copy email behavior (vanilla, no deps)
│   ├── img/
│   │   ├── valentino-carmona.png         # Professional portrait (Hero)
│   │   ├── about-identity.png            # Illustration (About section)
│   │   ├── escudo-de-armas.png           # Family coat of arms (Footer)
│   │   └── og-preview.png                # Social preview image (planned for Release 4)
│   └── assets/
│       └── valentino_carmona_cv.pdf      # Single verified CV (direct download)
├── .github/workflows/deploy-pages.yml    # Static GitHub Pages deployment from src/
├── docs/producto/                        # SDD product documentation (vision, USM, backlog, traceability)
├── specs/                                # Spec Kit specifications per release
├── .specify/                             # Constitutional governance & Spec Kit templates
└── .agents/                              # AI agent skills and operational rules (F03 SDD evidence)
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

## Local preview

No dependencies or build step are required. Clone the repository and serve `src/` locally:

```bash
git clone https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io.git
cd ValentinoCarmonaS.github.io
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Then open `http://127.0.0.1:8000/`.

## Before deploying

1. Verify `src/assets/valentino_carmona_cv.pdf` is up to date
2. Add `og-preview.png` (1200×630) into `src/img/` (planned for Release 4)
3. Ensure GitHub repository **Settings → Pages → Source** is set to **GitHub Actions**
4. Push `main` → `.github/workflows/deploy-pages.yml` deploys `src/` automatically

## License

All rights reserved. Source visible for reference only.