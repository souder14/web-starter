export const site = {
  name: "Erick Built It.",
  shortName: "EBI",
  tagline: "Built to stand out. Built to get results.",
  description:
    "Websites, AI agents, review systems, and custom digital products for growing businesses.",
  domain: "https://erickbuiltit.com",
  contact: {
    email: "hello@erickbuiltit.com",
    location: "Los Angeles, CA",
  },
  nav: [
    { label: "Home", id: "home" },
    { label: "Services", id: "services" },
    { label: "Work", id: "work" },
    { label: "AI Agents", id: "agents" },
    { label: "Reviews", id: "reviews" },
    { label: "About", id: "about" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" },
  ],
  services: [
    {
      title: "Web Design",
      copy: "High-converting websites that look killer and turn visitors into customers.",
      image: "/images/service-card/web-design-icon.png",
    },
    {
      title: "Graphic Design",
      copy: "Bold branding, logos, and visuals that make your business unforgettable.",
      image: "/images/service-card/graphic-design-icon.png",
    },
    {
      title: "Software Development",
      copy: "Custom web apps and tools built to streamline and scale your business.",
      image: "/images/service-card/software-development-icon.png",
    },
    {
      title: "AI Agent Building",
      copy: "Smart AI agents that answer, qualify, follow up, and keep business moving.",
      image: "/images/service-card/ai-agent-icon.png",
    },
    {
      title: "Google Review Management",
      copy: "More five-star reviews, stronger trust, and a reputation that wins.",
      image: "/images/service-card/review-management-icon.png",
    },
  ],
  projects: [
    {
      tag: "Web Design",
      title: "Iron Peak Fitness",
      subtitle: "High-Converting Website",
      blurb: "A bold fitness site built to book intros and fill classes—not just look good in a gallery.",
      result: "More membership inquiries",
      theme: "fitness",
    },
    {
      tag: "Branding",
      title: "Lumière Skincare",
      subtitle: "Brand Identity & Packaging",
      blurb: "A clean, premium identity system that makes the product feel elevated on shelf and online.",
      result: "Stronger shelf presence",
      theme: "brand",
    },
    {
      tag: "Software",
      title: "FleetFlow",
      subtitle: "Custom Web Application",
      blurb: "An operations dashboard that replaces scattered spreadsheets with one clear workflow.",
      result: "Hours saved every week",
      theme: "software",
    },
    {
      tag: "Web Design",
      title: "Built Right.",
      subtitle: "Contractor Website",
      blurb: "A trust-first contractor site that turns neighborhood searches into booked estimates.",
      result: "More booked estimates",
      theme: "contractor",
    },
  ],
  stats: [
    { value: "150+", label: "Projects completed" },
    { value: "98%", label: "Client satisfaction" },
    { value: "5.0★", label: "Average Google rating" },
    { value: "250K+", label: "Leads generated for clients" },
    { value: "$10M+", label: "Revenue impact delivered" },
  ],
  faq: [
    {
      question: "How long does a website take?",
      answer:
        "Most focused marketing sites launch in 4–8 weeks, depending on scope, feedback, and content readiness.",
    },
    {
      question: "How much does it cost?",
      answer:
        "Every build is scoped around the business goal. After a quick discovery call, you’ll receive a clear proposal with no mystery fees.",
    },
    {
      question: "Do you work with small businesses?",
      answer:
        "Yes. The systems are designed for ambitious small and growing businesses that need practical, measurable results.",
    },
    {
      question: "Will my site be SEO friendly?",
      answer:
        "Yes. Every site includes semantic structure, fast-loading foundations, responsive layouts, and search-ready metadata.",
    },
    {
      question: "Can you help with maintenance?",
      answer:
        "Yes. Ongoing care, optimization, automation, and growth support can be included after launch.",
    },
  ],
  process: [
    { number: "1", title: "Discover", copy: "Learn your business, goals, and challenges." },
    { number: "2", title: "Strategize", copy: "Craft a custom plan that aligns with your goals." },
    { number: "3", title: "Build", copy: "Design, develop, and implement your solution." },
    { number: "4", title: "Launch", copy: "Test everything and launch with confidence." },
    { number: "5", title: "Grow", copy: "Optimize, automate, and keep you winning." },
  ],
  testimonials: [
    {
      quote:
        "Erick Built It took our outdated website and turned it into our number-one lead generator.",
      name: "Jason M.",
      company: "Peak Construction",
    },
    {
      quote:
        "The AI agent feels like a team member. We never miss a lead now.",
      name: "Sarah T.",
      company: "FitTrack Pro",
    },
    {
      quote:
        "Our reviews went from almost none to a steady flow of five-stars. Business is booming!",
      name: "Melissa R.",
      company: "Revive Med Spa",
    },
  ],
  social: {},
} as const;

export type NavItem = (typeof site.nav)[number];
