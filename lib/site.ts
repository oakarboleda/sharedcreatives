export const SITE_URL = "https://sharedcreatives.com"

export const SITE = {
  name: "Shared Creatives Collective",
  legalName: "Shared Creatives Collective",
  url: SITE_URL,
  email: "hello@sharedcreatives.com",
  tagline: "AI can write code. We engineer software.",
  description:
    "We help businesses build, secure, modernize and maintain software — from greenfield and existing apps to turning AI-generated prototypes into production-ready products.",
  shortDescription:
    "AI can write code. We engineer software. We help businesses build, secure, modernize and maintain reliable software.",
} as const

export const SITE_PAGES = [
  { path: "/", title: "Home", summary: "Overview of Shared Creatives Collective software engineering services." },
  { path: "/about", title: "About", summary: "How we engineer software and use AI to support people, not replace them." },
  { path: "/contact", title: "Contact", summary: "How to start a conversation or email the collective." },
  { path: "/#services", title: "Services", summary: "Build, secure, modernize, and maintain — including AI prototypes to production." },
  { path: "/#pricing", title: "Pricing", summary: "Typical project budgets and month-to-month support ranges." },
  { path: "/#faq", title: "FAQ", summary: "How engagements start, who ships the work, and our AI approach." },
  { path: "/privacy", title: "Privacy Notice", summary: "How the marketing site handles information." },
  { path: "/terms", title: "Terms of Use", summary: "Terms for using sharedcreatives.com." },
] as const
