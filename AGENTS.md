# AGENTS.md — Website starter (canonical)

This repo is a **blank website starter**, not a finished client site. Agents must rebrand, redesign, and fill content per project. Prefer the framework patterns here over inventing a new stack.

**Human entry:** `README.md`  
**Prompt library:** `prompts/README.md`

---

## Stack

| Layer | Choice |
|-------|--------|
| Build | Vite 8 |
| UI | React 19 + TypeScript |
| Styles | Tailwind CSS v4 + CSS variables in `src/index.css` |
| Motion | GSAP + `@gsap/react` + Motion (`motion/react`) |
| Icons | `lucide-react` |
| Tests | Vitest |
| Deploy | Cloudflare (Wrangler static assets / SPA) |

---

## Mandatory read order

### Every session

1. **This file** (`AGENTS.md`)
2. `prompts/00-start-here.md`
3. `prompts/README.md` (index — open only the phases you need)

### New client / new site

4. `prompts/checklists/complete-site-build.md`
5. `prompts/concepts/brand-brief.md`
6. `prompts/development/project-bootstrap.md`
7. Fill `src/data/site.ts`, then `index.html` meta, `design-system/MASTER.md`

### Scroll-driven / cinematic sites

8. `prompts/animation/scroll-driven-site.md`
9. `prompts/animation/frame-sequence-hero.md`
10. `prompts/media/video-and-scroll-media.md`
11. `prompts/animation/reduced-motion.md`

### Before claiming “done” / launch

12. `prompts/checklists/seo.md`
13. `prompts/checklists/performance.md`
14. `prompts/checklists/accessibility.md`
15. `prompts/checklists/pre-launch.md`
16. Run `npm run lint`, `npm run test`, `npm run build`

---

## What to read, and why

| Path | Why open it |
|------|-------------|
| `src/data/site.ts` | Brand name, tagline, nav, contact — **single config source** |
| `src/App.tsx` | Page composition / section order |
| `src/components/*` | Header, Hero, Section shell, optional HeroMedia |
| `src/hooks/*` | Reduced motion, media query, active section, section intros |
| `src/lib/heroFrames.ts` | Frame-sequence math + enable flag |
| `src/index.css` | Design tokens, layout, component CSS |
| `index.html` | Title, description, OG, fonts, JSON-LD hooks |
| `design-system/MASTER.md` | Brand system rules (page overrides in `design-system/pages/`) |
| `assets/` | Public static files (robots, sitemap, images, frames) |
| `source-media/` | Local-only raw video/PSD (gitignored) — never deploy |
| `prompts/**` | Process docs, checklists, generation prompts |
| `vite.config.ts` | Public dir + Cloudflare oversize/media filter |
| `wrangler.jsonc` | Deploy project name + SPA fallback |
| `extract_video_frames.py` | Optional video → WebP frame extraction |

---

## Media generation (required when assets are missing)

When the project needs images, hero stills, service photos, lifestyle shots, OG images, or logos:

1. **Use the image generation skill** available in the agent environment (`imagine`, `image_gen` / `image_edit`, or equivalent).
2. **Prefer Higgsfield** when available: `higgsfield-generate`, Higgsfield MCP, product photoshoot / marketplace skills as appropriate.
3. Follow `prompts/media/image-generation.md` for sizes, formats, and file placement.
4. Put **deployable** outputs in `assets/` (WebP/JPG/PNG/SVG). Keep raw video/PSD in `source-media/`.
5. For scroll heroes: generate or source video → extract frames → enable `FRAME_SEQUENCE_ENABLED` — see animation + video prompts.

Do **not** invent stock URLs or leave broken image paths. Generate or use placeholders intentionally.

---

## Skills map (when installed)

| Need | Skill / tool |
|------|----------------|
| UI components / Tailwind polish | `ui-styling`, `ui-ux-pro-max` |
| Brand system / CIP | `brand`, `design`, `design-system` |
| Scroll-driven premium patterns | `aura-landing` (if installed) |
| Image / video generation | `imagine`, `higgsfield-generate`, Higgsfield MCP |
| Perf audit | `web-perf` |
| Cloudflare deploy | `wrangler`, `cloudflare` |
| Plans / multi-step | brainstorming → writing-plans → implement |

---

## Do / Don't

**Do**

- Start from `site.ts` + tokens before mass component work
- Keep copy and lists in `src/data/` when possible
- Respect `prefers-reduced-motion` for all motion
- Match legal / phone / hours to **client-provided** facts only
- Verify with lint, test, and build before saying work is complete

**Don't**

- Ship placeholder `example.com` / fake phone numbers in production
- Commit `source-media/` videos or multi-hundred-MB frame dumps carelessly
- Deploy `.mp4` / `.psd` as public assets (filter strips them; still avoid)
- Skip SEO/meta when “just building UI”
- Claim scroll hero works without frames on disk + `FRAME_SEQUENCE_ENABLED`

---

## Phase gates

1. **Brief approved** → then concept / IA  
2. **Concept + tokens approved** → then full UI build  
3. **Content accuracy checked** → then SEO schema  
4. **Perf + a11y + pre-launch** → then deploy  

---

## Commands

```bash
npm install
npm run dev
npm run lint
npm run test
npm run build
npm run deploy   # requires Wrangler auth
```
