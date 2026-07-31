# Erick Built It. — Design System

**Generated:** 2026-07-30  
**Category:** Creative digital agency  
**Design dials:** Variance 9/10 | Motion 9/10 | Density 8/10

## Direction

Bold pop meets hand-inked comic poster. The page should feel like a screen-printed
campaign wall: oversized condensed type, flat saturated color, paper grit, hard
black rules, paint swipes, imperfect rotations, and fast conversion-focused copy.

## Color palette

| Role | Hex | CSS variable |
|---|---|---|
| Ink / primary | `#090909` | `--ink` |
| Paper / background | `#F4EDDF` | `--paper` |
| CTA yellow | `#FFDF00` | `--yellow` |
| Hot pink | `#ED2B82` | `--pink` |
| Electric blue | `#1167DF` | `--blue` |
| Orange accent | `#FF633D` | `--orange` |
| Teal accent | `#00B7A8` | `--teal` |

## Typography

- Display: Anton, uppercase, compressed, 0.90–1.0 line-height.
- Body: Barlow Condensed, typically 600–800 weight.
- Hand notes: Permanent Marker, used sparingly for labels and doodle copy.
- Headline color may shift line-by-line, but body text must maintain 4.5:1 contrast.

## Components

- Buttons: 3px ink border, 5px offset shadow, sharp 3px radius, uppercase label.
- Cards: paper fill, 2–3px black border, slight rotation allowed on hover only.
- Header: fixed black bar with yellow primary sticker CTA.
- Sections: full bleed yellow, black, blue, pink, and paper bands with torn edges.
- Doodles: native SVG, round caps, black or single brand color, transform-only motion.

## Motion

- Load: stagger hero lines, character, and bubble with back easing.
- Scroll: 40px section reveals and subtle hero parallax.
- Ambient: ±5° doodle wiggle with varied 1.2–1.8 second timing.
- Interactions: 180–220ms pressed/hover feedback.
- Reduced motion: all ambient, reveal, and parallax effects disabled.

## Responsive rules

- 375px: single-column sections, 44px minimum controls, no horizontal page scroll.
- 768px: two-column service/work cards where space allows.
- 1024px+: dense desktop poster composition.
- Content hierarchy and all calls to action remain available at every breakpoint.

## Do / Don’t

- Do keep illustrations bold, friendly, and commercial rather than childish.
- Do keep decorative assets behind readable text and outside focus order.
- Do use yellow as the principal action color and pink/blue as sectional punctuation.
- Don’t use soft glassmorphism, large radii, gradients as the main aesthetic, or emoji icons.
- Don’t animate layout dimensions or require motion to understand content.
