# Checklist — performance

- [ ] Hero LCP is a single optimized image or poster (not full sequence)
- [ ] Frame sequences deferred after first paint (`heroFrames` plan)
- [ ] Mobile uses reduced frame count when scrubbing
- [ ] WebP/AVIF preferred; no multi‑MB PNG heroes
- [ ] Fonts: `preconnect` + `display=swap`; limit weights
- [ ] No unused heavy libs
- [ ] Avoid layout shift: dimensions on media; reserve space
- [ ] Scroll listeners passive; kill GSAP triggers on unmount
- [ ] Cloudflare 25MB per-file limit respected
- [ ] Production build analyzed for surprise chunks

Details: `prompts/performance/`
