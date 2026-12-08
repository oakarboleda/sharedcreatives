"use client"

import * as Accordion from "@radix-ui/react-accordion"
import { cn } from "cn"
import { type ReactNode } from "react"

import { useAnimeScrollScope } from "@/lib/use-anime-scroll-scope"

const answerClass = "text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300"

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "Who do you work with?",
    answer:
      "Product and marketing leaders who need senior engineers, designers, and architects on the work — not a junior bench or a vibe-coded throwaway.",
  },
  {
    question: "How do engagements start?",
    answer:
      "A short discovery call to lock scope, risk, and the right people for the work. You get a clear timeline and budget range before we start building.",
  },
  {
    question: "Single project or recurring support?",
    answer:
      "Both. Scoped builds when you need a launch, slice, or rebuild. Monthly retainers when the roadmap keeps moving and you want the same seniors on call.",
  },
  {
    question: "Who actually does the work?",
    answer:
      "People with 15+ years shipping production software. Architecture, design, and engineering stay with named seniors — no bait-and-switch staffing.",
  },
  {
    question: "What happens after I request a quote?",
    answer:
      "A lead reviews your note, follows up within a few business days, and schedules a scoping conversation if we’re the right fit.",
  },
  {
    question: "What is your approach to artificial intelligence?",
    answer: (
      <div className="flex flex-col gap-4">
        <p>
          At Shared Creatives, we believe artificial intelligence should empower people, not replace them.
        </p>
        <p>
          We embrace AI as a tool to reduce repetitive work, accelerate development, improve accessibility, and
          create more opportunities for meaningful human work.
        </p>
        <p>
          Our vision is rooted in the belief that technological progress should benefit the people who build and
          use technology, not come at their expense.
        </p>
        <p>We approach AI integration with a commitment to:</p>
        <ul className="flex list-disc flex-col gap-3 pl-5">
          <li>
            <span className="font-medium text-neutral-800 dark:text-neutral-100">Human-centered development:</span>{" "}
            People remain responsible for decisions, creativity, and quality.
          </li>
          <li>
            <span className="font-medium text-neutral-800 dark:text-neutral-100">Responsible implementation:</span>{" "}
            Privacy, security, transparency, and ethical considerations guide how we use AI.
          </li>
          <li>
            <span className="font-medium text-neutral-800 dark:text-neutral-100">Worker empowerment:</span> We
            prioritize supporting workers rather than displacing them.
          </li>
          <li>
            <span className="font-medium text-neutral-800 dark:text-neutral-100">Human oversight:</span> AI-generated
            work is subject to human review, testing, and validation.
          </li>
          <li>
            <span className="font-medium text-neutral-800 dark:text-neutral-100">Shared prosperity:</span> The
            benefits of technological advancement should be shared, not concentrated.
          </li>
        </ul>
        <p>
          Whether we&apos;re using AI in our development process or integrating it into your software, our goal is
          to build technology that works for people, not against them.
        </p>
      </div>
    ),
  },
]

export function FaqSection() {
  const root = useAnimeScrollScope<HTMLElement>(({ animate, onScroll, stagger, rootElement }) => {
    animate(".faq-intro", {
      opacity: [0, 1],
      y: [28, 0],
      duration: 900,
      ease: "outExpo",
      delay: stagger(90),
      autoplay: onScroll({
        target: rootElement,
        enter: "bottom-=18% top",
        leave: "top bottom",
        repeat: false,
      }),
    })

    animate(".faq-item", {
      opacity: [0, 1],
      y: [28, 0],
      duration: 750,
      ease: "outExpo",
      delay: stagger(80),
      autoplay: onScroll({
        target: rootElement,
        enter: "bottom-=8% top",
        leave: "top bottom",
        repeat: false,
      }),
    })
  })

  return (
    <section
      ref={root}
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-neutral-100 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-50"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="max-w-3xl">
          <p className="faq-intro font-mono text-sm tracking-[0.18em] text-accent uppercase">FAQ</p>
          <h2
            id="faq-heading"
            className="faq-intro mt-5 font-heading text-4xl leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Questions before you start.
          </h2>
          <p className="faq-intro mt-6 max-w-2xl text-lg leading-relaxed text-neutral-700 text-pretty sm:text-xl dark:text-neutral-300">
            How we engage, who ships the work, and what happens after you reach out.
          </p>
        </div>

        <Accordion.Root
          type="single"
          collapsible
          className="faq-list mt-16 max-w-4xl border-y border-neutral-300 lg:mt-20 dark:border-neutral-700"
        >
          {faqs.map((faq) => (
            <Accordion.Item
              key={faq.question}
              value={faq.question}
              className="faq-item border-b border-neutral-300 last:border-b-0 dark:border-neutral-700"
            >
              <Accordion.Header asChild>
                <h3>
                  <Accordion.Trigger
                    className={cn(
                      "group flex w-full items-center justify-between gap-6 py-6 text-left",
                      "font-heading text-xl tracking-tight transition-colors hover:text-accent sm:text-2xl"
                    )}
                  >
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="font-mono text-lg text-neutral-500 transition-transform group-data-[state=open]:rotate-45"
                    >
                      +
                    </span>
                  </Accordion.Trigger>
                </h3>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden">
                <div className={cn("pb-6", answerClass)}>{faq.answer}</div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
