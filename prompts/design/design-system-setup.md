# Design system setup

## Steps

1. Approve visual direction (`visual-direction.md`)
2. Fill `design-system/MASTER.md` tables (color, type, space, motion)
3. Mirror into `src/index.css` `:root` and optional `@theme`
4. Optional page overrides: `design-system/pages/<page>.md`
5. Implement components to match specs — not the reverse

## Agent prompt

```text
Update design-system/MASTER.md and src/index.css tokens to match the approved brand.
Keep semantic names (--background, --surface, --text, --accent, --border).
Do not hardcode one-off hex values deep in components when a token exists.
Document button variants and section heading patterns.
```
