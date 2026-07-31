# Frame-sequence hero kit

## Files

| File | Role |
|------|------|
| `src/lib/heroFrames.ts` | Counts, paths, load plan, progress → frame |
| `src/components/HeroMedia.tsx` | Canvas draw + ScrollTrigger scrub + preload |
| `src/components/Hero.tsx` | Mounts HeroMedia when enabled |
| `assets/hero-frames/` | `frame_00001.webp` … |

## Enable steps

1. Place frames: `assets/hero-frames/frame_XXXXX.webp` (5-digit, 1-based)
2. In `heroFrames.ts`:
   - `FRAME_DIRECTORY = "/hero-frames"`
   - `DESKTOP_FRAME_COUNT = <file count>`
   - `MOBILE_FRAME_COUNT = 40–60` typical
   - `FRAME_SEQUENCE_ENABLED = true`
3. Optional: preload poster in `index.html` for LCP
4. Run tests: `npm run test` (pure math)

## Agent rules

- Do not enable the flag without frames on disk
- Keep `planFrameLoads` critical = `[0]` only
- Never load the full sequence before first paint
- Document focus/crop needs if subject is off-center (extend HeroMedia carefully)
