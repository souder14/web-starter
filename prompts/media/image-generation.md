# Image generation (skills + Higgsfield)

## Policy

When the site needs images and the client did not provide them, **generate** them — do not leave broken paths or random hotlinked stock.

## Preferred tools (use what the agent has)

1. **Higgsfield** — `higgsfield-generate` skill, Higgsfield MCP, product photoshoot / marketplace skills when relevant  
2. **Imagine / image_gen / image_edit** — Grok Build image tools  
3. Other configured image MCPs  

## Agent prompt

```text
Generate website imagery for this project.

For each asset define:
- Purpose (hero, card, OG, icon backdrop)
- Aspect ratio and min resolution
- Style anchors (from brand brief)
- Text-safe regions if overlay copy exists
- Output filename under assets/

Use Higgsfield or the image generation skill available in this environment.
Export web-friendly WebP/JPG. Avoid huge PNG.
Update components to reference the new files.
Do not invent photos of real private individuals.
```

## Typical set

| Asset | Size guide |
|-------|------------|
| Hero still / poster | 1920×1080+ WebP |
| Card / service | 1200×900 WebP |
| OG image | 1200×630 |
| Logo | SVG preferred |
| Favicon | 32/180 PNG or SVG |

## After generation

- Place in `assets/`
- Compress if > ~300KB for non-hero
- Set width/height attributes
- Informative `alt` text
