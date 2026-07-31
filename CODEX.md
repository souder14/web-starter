# CODEX.md

Read **`AGENTS.md` first** — it is the source of truth for this starter.

## Codex-specific notes

1. Follow the mandatory read order in `AGENTS.md`.
2. New project bootstrap: `prompts/development/project-bootstrap.md` + fill `src/data/site.ts`.
3. **Image generation:** use image generation skills / Higgsfield when the site needs visual assets. Follow `prompts/media/image-generation.md` and place outputs under `assets/`.
4. **Scroll frame heroes:** enable only after frames exist; see `prompts/animation/frame-sequence-hero.md`.
5. Keep pure logic testable (`src/lib/*`); run `npm run test`.
6. Deploy via Wrangler using `prompts/development/deployment-cloudflare.md`.

## Skill paths

Codex may resolve skills from user skill installs (e.g. `~/.codex/skills/`). Prefer project `prompts/` for process; use global skills for generation and specialized UI patterns.

## Verification

```bash
npm run lint && npm run test && npm run build
```

Do not claim completion without the pre-launch checklist when shipping a client site.
