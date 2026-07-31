# Checklist — pre-launch

## Identity & content

- [ ] No `Site Name`, `example.com`, or `555` placeholders left
- [ ] Phone / email / hours / areas match client source of truth
- [ ] All CTAs go to real destinations
- [ ] Legal pages present if required and client-approved
- [ ] Favicon + logo correct

## Technical

- [ ] `npm run lint` passes
- [ ] `npm run test` passes
- [ ] `npm run build` passes
- [ ] Production preview (`npm run preview`) smoke-tested
- [ ] SPA routes (if any) load on hard refresh (Cloudflare SPA mode)

## SEO & share

- [ ] Unique title + meta description
- [ ] Canonical URL set to production domain
- [ ] OG/Twitter tags + share image
- [ ] sitemap.xml + robots.txt point at production
- [ ] JSON-LD validates (Rich Results / schema tester)

## Performance & a11y

- [ ] LCP element is intentional (not a late heavy frame)
- [ ] Images have dimensions / modern formats
- [ ] `prefers-reduced-motion` verified
- [ ] Keyboard nav + focus visible
- [ ] Touch targets ≥ 44px on mobile primary actions

## Deploy

- [ ] `wrangler.jsonc` name correct
- [ ] Custom domain / DNS planned
- [ ] Analytics only if client requested (privacy-aware)
