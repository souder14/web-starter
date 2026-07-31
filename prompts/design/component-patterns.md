# Component patterns (this starter)

## Prefer

| Pattern | Location |
|---------|----------|
| Site config | `src/data/site.ts` |
| Header + mobile menu | `src/components/Header.tsx` |
| Hero | `src/components/Hero.tsx` |
| Section chrome + intro motion | `src/components/Section.tsx` |
| Optional frame scrub | `src/components/HeroMedia.tsx` |
| Footer | `src/components/Footer.tsx` |

## Conventions

- Section roots: `<section id="..." aria-labelledby="...">`
- Motion hooks on heading: `data-motion-heading`, `data-motion-title`, etc.
- Buttons: `.button`, `.button--primary`, `.button--ghost`
- Layout width: `.shell`
- Keep presentational components; put lists/copy in `src/data/`

## Agent prompt

```text
Add a new section following Section.tsx patterns.
Register id in site.nav if it is a primary destination.
Reuse tokens from index.css. Avoid one-off layout systems.
```
