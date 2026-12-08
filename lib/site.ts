export const SITE_URL = "https://sharedcreatives.com"

export const SITE = {
  name: "Shared Creatives Collective",
  legalName: "Shared Creatives Collective",
  url: SITE_URL,
  email: "hello@sharedcreatives.com",
  tagline: "Profit for all.",
  description:
    "Senior engineers, designers, and architects building durable product and platform work for companies that need software they can stand behind.",
  shortDescription:
    "Senior engineers, designers, and architects — 15+ years in — building durable product work for companies that refuse to ship vibe-coded liability.",
} as const

export const SITE_PAGES = [
  { path: "/", title: "Home", summary: "Overview of Shared Creatives Collective services and positioning." },
  { path: "/about", title: "About", summary: "Who we are and why we structure work around shared upside." },
  { path: "/contact", title: "Contact", summary: "How to start a conversation or email the collective." },
  { path: "/#pricing", title: "Pricing", summary: "Typical project budgets and month-to-month support ranges." },
  { path: "/#faq", title: "FAQ", summary: "How engagements start, who ships the work, and our AI approach." },
  { path: "/privacy", title: "Privacy Notice", summary: "How the marketing site handles information." },
  { path: "/terms", title: "Terms of Use", summary: "Terms for using sharedcreatives.com." },
] as const
