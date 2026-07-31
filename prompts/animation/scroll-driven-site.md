# Prompt — build a scroll-driven animated site

## When to use

Cinematic marketing pages where scroll progresses a story (frame scrub, pinned scenes, choreographed sections).

## End-to-end agent prompt

```text
Build a scroll-driven site on this web-starter stack (React, GSAP ScrollTrigger, optional canvas frame scrub).

Phase A — Storyboard
1. Define 5–8 scroll beats (what the user sees and feels each beat).
2. Mark which beats need video/frames vs CSS/GSAP only.
3. Define reduced-motion fallback for every beat.

Phase B — Media
4. Generate or source hero motion media via Higgsfield / video tools.
5. Extract WebP frames with extract_video_frames.py into assets/hero-frames/.
6. Set DESKTOP_FRAME_COUNT, MOBILE_FRAME_COUNT, FRAME_DIRECTORY, FRAME_SEQUENCE_ENABLED=true in src/lib/heroFrames.ts.

Phase C — Implement
7. Hero section tall enough for scrub (hero--sequence pattern).
8. HeroMedia canvas scrub tied to ScrollTrigger on the hero.
9. Critical path: only frame 0 / poster for LCP; defer remaining frames after first paint.
10. Section intros via useSectionIntroMotion; pin sparingly.
11. Kill all ScrollTriggers on unmount; respect useReducedMotion.

Phase D — Verify
12. Desktop scrub smooth; mobile uses fewer frames.
13. prefers-reduced-motion shows static poster, no scrub.
14. lint, test, build; check LCP and CLS.

Read also: frame-sequence-hero.md, gsap-scrolltrigger.md, reduced-motion.md,
media/video-and-scroll-media.md, performance/asset-budgets.md.
```

## Architecture notes

- **Poster first:** never block first paint on full sequence
- **Sampling:** mobile logical frames map across full desktop strip (`getFrameSource`)
- **Scrim:** keep text readable over media
- **Sticky copy:** optional sticky hero content while background scrubs
