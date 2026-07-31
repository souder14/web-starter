# Checklist — complete site build

Use this as the master pipeline from blank starter → launch.

## 1. Discovery

- [ ] Business name, legal entity, locations
- [ ] Primary offer and secondary services
- [ ] Audience + primary conversion (call, form, book, buy)
- [ ] Brand assets (logo, colors, fonts) or need to generate
- [ ] References / competitors (not to clone)
- [ ] Constraints: deadline, budget, must-have pages

→ `concepts/brand-brief.md`

## 2. Concept & IA

- [ ] Site narrative arc (hero → proof → offer → CTA)
- [ ] Page list (home only vs multi-page)
- [ ] Section list + primary CTA per section
- [ ] Motion level (none / light / scroll-driven)

→ `concepts/site-concept.md`, `concepts/information-architecture.md`

## 3. Design system

- [ ] Palette, type, spacing, radius, elevation
- [ ] Write `design-system/MASTER.md`
- [ ] Mirror tokens in `src/index.css`
- [ ] Button / card / header / footer specs

→ `design/design-system-setup.md`, `design/visual-direction.md`

## 4. Bootstrap code

- [ ] Rename package + wrangler project
- [ ] Fill `src/data/site.ts`
- [ ] Update `index.html` meta + fonts
- [ ] Update robots/sitemap domain

→ `development/project-bootstrap.md`

## 5. Content

- [ ] Headlines, subcopy, CTAs
- [ ] Service/feature list with real claims only
- [ ] Reviews only if verified
- [ ] Legal pages if required (client-approved)

→ `concepts/copywriting.md`, `checklists/content.md`

## 6. Media

- [ ] Logo / favicon / OG image
- [ ] Section imagery (generate via skills/Higgsfield if needed)
- [ ] Optimize to WebP; place in `assets/`
- [ ] Optional: hero video → frames

→ `media/image-generation.md`, `media/asset-pipeline.md`

## 7. Build UI

- [ ] Header + nav + mobile menu
- [ ] Hero
- [ ] Sections (use `Section` pattern)
- [ ] Footer + contact
- [ ] Forms if needed (wire real endpoint)

→ `development/building-sections.md`, `design/component-patterns.md`

## 8. Motion

- [ ] Section intro motion (respect reduced motion)
- [ ] Optional frame scrub hero enabled only with frames
- [ ] No layout thrash / CLS from motion

→ `animation/*`

## 9. SEO

- [ ] Titles, descriptions, H1 hierarchy
- [ ] Canonical + OG
- [ ] JSON-LD appropriate to business type
- [ ] sitemap.xml + robots.txt

→ `seo/*`, `checklists/seo.md`

## 10. Performance

- [ ] LCP image/poster strategy
- [ ] Deferred non-critical frames/scripts
- [ ] Image dimensions + modern formats
- [ ] Bundle sanity (`npm run build`)

→ `performance/*`, `checklists/performance.md`

## 11. Accessibility

- [ ] Skip link, landmarks, focus, contrast
- [ ] Keyboard mobile menu
- [ ] Reduced motion paths

→ `checklists/accessibility.md`

## 12. QA & launch

- [ ] Responsive QA
- [ ] Content accuracy
- [ ] Pre-launch checklist
- [ ] Deploy Cloudflare
- [ ] Smoke-test production URL

→ `qa/*`, `checklists/pre-launch.md`, `development/deployment-cloudflare.md`
