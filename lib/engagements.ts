export type PricingOption = {
  name: string
  timeline: string
  budget: string
  description: string
  includes: string[]
  lowPrice: number
  highPrice: number
  priceCurrency: "USD"
  billingDuration?: "P1M"
}

export type Engagement = {
  id: "project" | "retainer"
  label: string
  eyebrow: string
  headline: string
  body: string
  note: string
  options: PricingOption[]
}

export const engagements: Record<"project" | "retainer", Engagement> = {
  project: {
    id: "project",
    label: "Single project",
    eyebrow: "Scoped build",
    headline: "A clear brief. A fixed runway. Senior people on the work.",
    body: "Most engagements are priced to your needs after a short discovery. These typical budget ranges give you a honest sense of timeline and cost before we talk — not fixed-price commitments.",
    note: "Final quotes follow discovery — scope, risk, and integrations move the number within these ranges.",
    options: [
      {
        name: "Launch Website",
        timeline: "3–5 weeks",
        budget: "$8,000–$18,000",
        description: "Marketing site or product marketing surface with design, build, and launch support.",
        includes: ["Discovery & IA", "UI design", "Production engineering", "Launch checklist"],
        lowPrice: 8000,
        highPrice: 18000,
        priceCurrency: "USD",
      },
      {
        name: "Product Slice",
        timeline: "4–8 weeks",
        budget: "$20,000–$40,000",
        description: "A durable feature set or MVP with architecture, design, and implementation by seniors.",
        includes: ["Technical architecture", "UX & UI", "Backend & frontend", "Handoff docs"],
        lowPrice: 20000,
        highPrice: 40000,
        priceCurrency: "USD",
      },
      {
        name: "Platform Rebuild",
        timeline: "8–16 weeks",
        budget: "$40,000–$90,000+",
        description: "Replace fragile vibe-coded or legacy systems with something you can defend in production.",
        includes: ["Audit & rewrite plan", "Security baseline", "Design system", "Migration support"],
        lowPrice: 40000,
        highPrice: 90000,
        priceCurrency: "USD",
      },
    ],
  },
  retainer: {
    id: "retainer",
    label: "Recurring support",
    eyebrow: "Monthly engagement",
    headline: "Ongoing capacity when the roadmap never really stops.",
    body: "Keep senior engineers, designers, and architects on call for product iteration, reviews, and the work you should not leave to a chatbot. All recurring plans are month to month.",
    note: "Dedicated pricing starts at the figure shown and scales with team composition, capacity, and project requirements.",
    options: [
      {
        name: "Steady",
        timeline: "Month to month",
        budget: "$6,000/month",
        description: "One embedded senior pod for backlog, polish, and production care.",
        includes: ["40 hours per month", "Engineering + design", "Async reviews", "Priority Slack"],
        lowPrice: 6000,
        highPrice: 6000,
        priceCurrency: "USD",
        billingDuration: "P1M",
      },
      {
        name: "Growth",
        timeline: "Month to month",
        budget: "$11,200/month",
        description: "A fuller squad for continuous delivery across design and engineering.",
        includes: ["80 hours per month", "Architect oversight", "Sprint planning", "Release support"],
        lowPrice: 11200,
        highPrice: 11200,
        priceCurrency: "USD",
        billingDuration: "P1M",
      },
      {
        name: "Dedicated",
        timeline: "Month to month",
        budget: "From $20,800/month",
        description: "Near full-time capacity when you need a reliable partner, not another vendor shuffle.",
        includes: ["Dedicated capacity", "Roadmap partnership", "On-call options", "Quarterly strategy"],
        lowPrice: 20800,
        highPrice: 20800,
        priceCurrency: "USD",
        billingDuration: "P1M",
      },
    ],
  },
}

export const allPricingOptions = [...engagements.project.options, ...engagements.retainer.options] as const
