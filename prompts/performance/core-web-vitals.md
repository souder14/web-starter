# Core Web Vitals (this stack)

## LCP

- Single poster / hero image with priority
- Fonts not blocking critical text longer than needed
- Avoid waiting on full frame sequence

## INP

- Keep scroll handlers light (frame index swap only)
- Debounce resize work; use ResizeObserver carefully
- Menu open/close should be CSS/transform friendly

## CLS

- Set width/height on images
- Reserve header space
- Don’t inject fonts that swap wildly without fallback metrics

## Agent prompt

```text
Audit this page for LCP/INP/CLS risks in a Vite SPA with optional frame scrub.
Propose concrete code changes, not generic advice.
```
