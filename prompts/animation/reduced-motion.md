# Reduced motion — mandatory

## Implementation in this starter

- `useReducedMotion()` hook (matchMedia)
- `MotionConfig reducedMotion="user"` in `App.tsx`
- Frame sequence skipped when reduced motion (`planFrameLoads` / HeroMedia)
- CSS: `scroll-behavior: auto` under prefers-reduced-motion

## Rules

- Never require motion to understand content
- Provide static poster/fallback for video or frames
- Keep focus and navigation identical
- Test Windows/macOS reduce-motion OS settings
