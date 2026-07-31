# web-starter

Blank, production-oriented **website starter** for future client builds.

**Stack:** Vite · React 19 · TypeScript · Tailwind CSS v4 · GSAP · Motion · Vitest · Cloudflare (Wrangler)

This is not a finished marketing site. Clone or copy this folder, fill `src/data/site.ts`, and follow the prompt library.

## Quick start

```bash
npm install
npm run dev
```

```bash
npm run lint
npm run test
npm run build
npm run deploy   # Cloudflare — requires wrangler login
```

## Start a new client site

1. Copy this folder (or clone the template repo).
2. Read `AGENTS.md` (agents) or `prompts/00-start-here.md` (humans + agents).
3. Fill `src/data/site.ts` and update `index.html` meta tags.
4. Work through `prompts/checklists/complete-site-build.md`.
5. Generate images with image/Higgsfield skills when needed (`prompts/media/`).
6. Optional cinematic hero: `prompts/animation/scroll-driven-site.md`.

## Agent entrypoints

## Agent entrypoints

| File | Audience |
|------|----------|
| `AGENTS.md` | All coding agents (canonical) |
| `CLAUDE.md` | Claude Code |
| `CODEX.md` | Codex |
| `prompts/` | Process docs, prompts, checklists |

## Layout

```text
src/           App shell, components, hooks, data, frame kit
assets/        Public static files (robots, sitemap, images)
design-system/ Brand rules (MASTER.md + optional page overrides)
prompts/       Full build-process documentation
source-media/  Local raw video/PSD only (gitignored)
```

## Optional scroll-frame hero

1. Put WebP frames in `assets/hero-frames/` as `frame_00001.webp` …
2. Set `FRAME_SEQUENCE_ENABLED = true` and frame counts in `src/lib/heroFrames.ts`
3. See `prompts/animation/frame-sequence-hero.md`

## License

Private starter — use freely for your client projects.
