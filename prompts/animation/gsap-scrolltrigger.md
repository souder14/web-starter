# GSAP ScrollTrigger notes

## Patterns used here

- **Once intros:** `start: "top 84%"`, `once: true` (section headings)
- **Scrub sequences:** `onUpdate` with `self.progress` (hero frames)
- **Scope:** `@gsap/react` `useGSAP` with `scope` ref + dependency on `reducedMotion`

## Rules

```text
- gsap.registerPlugin(ScrollTrigger) once per module is fine
- Always kill triggers / clear timelines on cleanup
- invalidateOnRefresh: true for scrub tied to layout
- Prefer transforming opacity/transform over layout properties
- Batch reads/writes; avoid heavy work in onUpdate (hero only swaps frames)
```

## Pinning

Use sparingly. Pinned sections increase complexity and mobile bugs. Prefer sticky CSS inside a tall section when possible (hero pattern).
