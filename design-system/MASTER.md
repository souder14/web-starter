# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

Fill this file after the brand brief and visual direction are approved.
Mirror tokens into `src/index.css` (`:root` / `@theme`).

---

**Project:** [Client / product name]  
**Generated:** [YYYY-MM-DD]  
**Category:** [Industry]  
**Design dials:** Variance _/10 | Motion _/10 | Density _/10

---

## Color palette

| Role | Hex | CSS variable |
|------|-----|--------------|
| Background | `#0a0a0b` | `--background` |
| Surface | `#121214` | `--surface` |
| Text | `#f4f4f5` | `--text` |
| Muted text | `#a1a1aa` | `--text-muted` |
| Accent / CTA | `#6ee7b7` | `--accent` |
| Border | `rgba(255,255,255,0.1)` | `--border` |

## Typography

- **Display:** Space Grotesk (or brand display)
- **Body:** Inter
- **Mood:** [3–8 adjectives]

## Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `--section-space-start` | `clamp(72px, 6vw, 104px)` | Section top |
| `--section-space-end` | `clamp(64px, 5vw, 88px)` | Section bottom |
| Shell max width | `1120px` | `.shell` |

## Motion

- Section intros: `useSectionIntroMotion` (once, when heading enters viewport)
- Hero: optional frame scrub — see `prompts/animation/`
- Always respect `prefers-reduced-motion`

## Components

Document buttons, cards, header, footer, forms, and section headings as they are defined for this project.

## Do / Don't

- **Do** keep copy and contact data in `src/data/`
- **Do** generate imagery with image skills / Higgsfield when assets are missing
- **Don't** hardcode client phone numbers outside `site.ts` / data files
