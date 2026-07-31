# Asset pipeline

| Location | Purpose | Deployed? |
|----------|---------|-----------|
| `assets/` | Public static (Vite `publicDir`) | Yes → `dist/` |
| `source-media/` | Raw video, PSD, experiments | No (gitignored) |
| `src/` | Imported assets (hashed) | Yes, via bundle |

## Naming

- `hero-frames/frame_00001.webp`
- `og-image.jpg`
- `logo.svg`
- kebab-case

## Never deploy

- `.mp4`, `.psd`, `.mov` as primary public heroes (build filter removes many; still don’t rely on it)
- Files > 25MB (Cloudflare Pages limit)

## Agent checklist

- [ ] Correct folder
- [ ] Optimized format
- [ ] Referenced path works in dev and build
- [ ] Not duplicated in source-media and assets without reason
