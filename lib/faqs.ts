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
      "Businesses that need software engineered for production — whether they are starting from scratch, maintaining an existing application, or turning an AI-generated prototype into something reliable.",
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
      "Both. Scoped builds when you need to launch, modernize, or harden a product. Monthly retainers when you need ongoing engineering to build, secure, and maintain what you already ship.",
    ],
  },
  {
    question: "Who actually does the work?",
    paragraphs: [
      "Experienced engineers who own architecture, security, and delivery. AI can accelerate the work; people remain responsible for making software reliable.",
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
      "We use AI to support people, not replace them.",
      "AI can write code. We engineer software — reviewing, securing, and hardening what ships so it holds up in production.",
      "We use AI to reduce repetitive work and move faster, then apply human judgment for architecture, security, testing, and quality.",
      "Whether we use AI in our process or help you productionize an AI-generated prototype, the goal is reliable software that works for your business.",
    ],
    introBeforeBullets: "We approach AI with a commitment to:",
    bullets: [
      {
        label: "Human-centered engineering",
        text: "People remain responsible for decisions, security, and quality.",
      },
      {
        label: "Responsible implementation",
        text: "Privacy, security, transparency, and ethical considerations guide how we use AI.",
      },
      {
        label: "Production readiness",
        text: "AI-assisted or AI-generated work is reviewed, tested, and hardened before it ships.",
      },
      {
        label: "Human oversight",
        text: "AI output is subject to engineering review, testing, and validation.",
      },
      {
        label: "Support, not replacement",
        text: "AI supports the people building and running software — it does not replace them.",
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
