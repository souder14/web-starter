# Layout & spacing

- **Shell:** `width: min(100% - 40px, 1120px)` (adjust per brand)
- **Section padding:** CSS vars `--section-space-start` / `--section-space-end`
- **Header offset:** `--header-height` + `scroll-padding-top` on `html`
- **Grids:** CSS grid / flex; Tailwind utilities allowed
- **Rhythm:** consistent vertical gaps (16 / 24 / 32 / 48)

Avoid magic margins that fight section padding. Prefer padding on sections, gaps inside.
