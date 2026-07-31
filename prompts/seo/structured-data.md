# Structured data (JSON-LD)

## Placement

`index.html` or injected script — keep in sync with visible facts.

## Common types

- `Organization` / `LocalBusiness` — service businesses  
- `WebSite` — sitelinks search (if applicable)  
- `FAQPage` — only if FAQ visible on page  
- `Product` / `SoftwareApplication` — product sites  

## Rules

- No schema for content that isn’t on the page
- Use absolute URLs and real phone (`tel` E.164 in schema)
- Validate before launch

## Agent prompt

```text
Add JSON-LD appropriate to this business type using only confirmed facts from site.ts / client data.
Comment the block clearly in index.html.
```
