# Project bootstrap

## Rename checklist

- [ ] `package.json` → `"name": "client-slug"`
- [ ] `wrangler.jsonc` → `"name": "client-slug"`
- [ ] `src/data/site.ts` — all fields
- [ ] `index.html` — title, description, theme-color, OG
- [ ] `assets/robots.txt` + `sitemap.xml` domain
- [ ] `design-system/MASTER.md` project header
- [ ] README title (optional)

## Commands

```bash
npm install
npm run dev
```

## Agent prompt

```text
Bootstrap this starter for client: <NAME>.
Fill site.ts and meta tags from provided facts only.
Leave unknown fields as explicit TODOs, not fake data.
```
