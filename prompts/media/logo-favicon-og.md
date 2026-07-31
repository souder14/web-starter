# Logo, favicon, OG

## Logo

- Prefer SVG in `assets/`
- Header brand can be text (`site.name`) until logo exists
- Provide light/dark variants if needed

## Favicon

- Add `favicon.ico` / `favicon.svg` + apple-touch as needed
- Link from `index.html`

## Open Graph

- 1200×630 image
- Absolute URL in `og:image` at launch
- Match title/description to page meta

## Agent prompt

```text
Create or generate logo mark + OG image consistent with the brand brief.
Use image generation skill / Higgsfield if no brand files exist.
Wire paths in index.html and Header.
```
