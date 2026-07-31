# Start here — new website from this starter

## Goal

Turn this blank starter into a client-ready site without reinventing the stack.

## Agent prompt (copy / adapt)

```text
You are building a production marketing website from the web-starter template.

1. Read AGENTS.md and this file.
2. Gather or confirm: business name, offer, audience, contact, locations, brand assets, references.
3. Fill src/data/site.ts and update index.html meta to match.
4. Follow prompts/checklists/complete-site-build.md phase by phase.
5. Use image generation skills / Higgsfield for missing visuals (prompts/media/image-generation.md).
6. If the site is scroll-driven/cinematic, follow prompts/animation/scroll-driven-site.md.
7. Do not invent phone numbers, reviews, or legal text.
8. Finish with lint, test, build + pre-launch checklist.
```

## Human checklist (first 30 minutes)

- [ ] Copy/clone folder; `npm install`
- [ ] Rename in `package.json` + `wrangler.jsonc` (`development/project-bootstrap.md`)
- [ ] Fill `src/data/site.ts`
- [ ] Update `index.html` title/description/theme-color
- [ ] Draft brand brief (`concepts/brand-brief.md`)
- [ ] Choose: simple landing vs scroll-driven cinematic
- [ ] `npm run dev` and confirm shell renders

## Output of this phase

- Valid project identity in config
- Clear site type (simple vs scroll)
- Link to the next prompt in the master checklist
