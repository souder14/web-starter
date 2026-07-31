/**
 * Single source of truth for site identity and navigation.
 * Fill this in first when starting a new client project.
 * Also update: index.html meta, assets/robots.txt, assets/sitemap.xml, wrangler.jsonc name.
 */
export const site = {
  name: "Site Name",
  tagline: "A clear promise in one line",
  description:
    "Short supporting description of what you do and who you help. Replace before launch.",
  domain: "https://example.com",
  contact: {
    email: "hello@example.com",
    phone: "+1 (555) 000-0000",
    phoneHref: "tel:+15550000000",
    location: "City, State",
  },
  nav: [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Work", id: "work" },
    { label: "Contact", id: "contact" },
  ],
  social: {
    // Add only real profiles before launch
  },
} as const;

export type NavItem = (typeof site.nav)[number];
