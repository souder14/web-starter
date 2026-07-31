# Motion choreography

## Default section intro

`useSectionIntroMotion` animates:

- rule scaleX
- kicker fade/slide
- title fade/rise
- copy fade

Markup must include `data-motion-*` attributes (see `Section.tsx`).

## Entrance philosophy

- Short (0.4–0.8s), ease out
- Stagger siblings slightly
- Once per section — don’t re-trigger endlessly
- Hero may use a load timeline; body uses scroll once

## Agent prompt

```text
Choreograph section motion consistently.
If reducedMotion, skip timelines (components already gate this).
Do not animate layout width/height if it causes CLS.
```
