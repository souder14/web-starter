# Asset budgets

| Asset | Budget (guideline) |
|-------|--------------------|
| Hero poster | ≤ 200–350 KB WebP |
| Desktop frame sequence | Prefer ≤ 120–240 frames; monitor total MB |
| Mobile logical frames | ~40–60 sampled |
| Section image | ≤ 150–250 KB |
| JS initial | Keep lean; no accidental huge deps |
| Single file on Pages | **&lt; 25 MB** hard limit |

When over budget: reduce resolution, frame count, quality, or defer.

Cloudflare filter in `vite.config.ts` strips oversize and video/PSD from `dist`.
