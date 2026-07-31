# Data layer

## Principle

Components present; data configures.

| Data | Place |
|------|--------|
| Brand, nav, contact | `src/data/site.ts` |
| Services, FAQs, reviews | `src/data/*.ts` |
| Legal | dedicated modules; client-approved only |

Avoid scattering phone numbers across Header/Footer/Hero — import `site`.
