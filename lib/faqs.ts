export type FaqBullet = {
  label: string
  text: string
}

export type FaqItem = {
  question: string
  paragraphs: string[]
  introBeforeBullets?: string
  bullets?: FaqBullet[]
}

export const faqs: FaqItem[] = [
  {
    question: "Who do you work with?",
    paragraphs: [
      "Product and marketing leaders who need senior engineers, designers, and architects on the work — not a junior bench or a vibe-coded throwaway.",
    ],
  },
  {
    question: "How do engagements start?",
    paragraphs: [
      "A short discovery call to lock scope, risk, and the right people for the work. You get a clear timeline and budget range before we start building.",
    ],
  },
  {
    question: "Single project or recurring support?",
    paragraphs: [
      "Both. Scoped builds when you need a launch, slice, or rebuild. Monthly retainers when the roadmap keeps moving and you want the same seniors on call.",
    ],
  },
  {
    question: "Who actually does the work?",
    paragraphs: [
      "People with 15+ years shipping production software. Architecture, design, and engineering stay with named seniors — no bait-and-switch staffing.",
    ],
  },
  {
    question: "What happens after I request a quote?",
    paragraphs: [
      "A lead reviews your note, follows up within a few business days, and schedules a scoping conversation if we’re the right fit.",
    ],
  },
  {
    question: "What is your approach to artificial intelligence?",
    paragraphs: [
      "At Shared Creatives, we believe artificial intelligence should empower people, not replace them.",
      "We embrace AI as a tool to reduce repetitive work, accelerate development, improve accessibility, and create more opportunities for meaningful human work.",
      "Our vision is rooted in the belief that technological progress should benefit the people who build and use technology, not come at their expense.",
      "Whether we're using AI in our development process or integrating it into your software, our goal is to build technology that works for people, not against them.",
    ],
    introBeforeBullets: "We approach AI integration with a commitment to:",
    bullets: [
      {
        label: "Human-centered development",
        text: "People remain responsible for decisions, creativity, and quality.",
      },
      {
        label: "Responsible implementation",
        text: "Privacy, security, transparency, and ethical considerations guide how we use AI.",
      },
      {
        label: "Worker empowerment",
        text: "We prioritize supporting workers rather than displacing them.",
      },
      {
        label: "Human oversight",
        text: "AI-generated work is subject to human review, testing, and validation.",
      },
      {
        label: "Shared prosperity",
        text: "The benefits of technological advancement should be shared, not concentrated.",
      },
    ],
  },
]

export function faqAnswerText(item: FaqItem): string {
  const parts = item.paragraphs.slice(0, item.bullets ? -1 : undefined)
  if (item.introBeforeBullets) {
    parts.push(item.introBeforeBullets)
  }
  if (item.bullets) {
    for (const bullet of item.bullets) {
      parts.push(`${bullet.label}: ${bullet.text}`)
    }
    const closing = item.paragraphs.at(-1)
    if (closing) {
      parts.push(closing)
    }
  }
  return parts.join(" ")
}
