# CLAUDE.md

Read **`AGENTS.md` first** — it is the source of truth for this starter.

## Claude-specific notes

1. Follow the mandatory read order in `AGENTS.md`.
2. For a new client site, open `prompts/00-start-here.md` and `prompts/checklists/complete-site-build.md` before writing UI.
3. **Images & media:** use available image generation skills (`imagine`, Higgsfield skills/MCP). Do not leave empty `src`/`assets` image references. See `prompts/media/image-generation.md`.
4. **Scroll-driven sites:** `prompts/animation/scroll-driven-site.md` + frame-sequence docs before implementing HeroMedia.
5. Prefer editing `src/data/site.ts` and `design-system/MASTER.md` over scattering brand strings.
6. Before finishing: lint, test, build; run checklists under `prompts/checklists/`.
7. If Playwright or browser tools are available, use them for visual QA per `prompts/qa/visual-qa.md`.

## Project skills (if present in environment)

- Design / UI: brand, design, ui-styling, ui-ux-pro-max  
- Motion landing patterns: aura-landing  
- Media: higgsfield-*, imagine  
- Infra: wrangler, cloudflare, web-perf  

## Do not

- Modify unrelated sibling projects (e.g. client production repos) unless the user opens that workspace.
- Invent legal copy, reviews, or contact details.
