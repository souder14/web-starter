# Deploy — Cloudflare

## Config

- `wrangler.jsonc` — project name, `assets.directory: ./dist`, SPA not found handling  
- Build output: `npm run build` → `dist/`  

## Commands

```bash
npm run build
npx wrangler login   # once
npm run deploy
```

## SPA routes

Deep links work via `not_found_handling: single-page-application`.  
Do not add conflicting `_redirects` 200 rewrites that loop.

## Agent notes

- Confirm account/permissions before deploy  
- Set custom domain in Cloudflare dashboard after first deploy  
- Never commit secrets  
