"use client"

import * as Accordion from "@radix-ui/react-accordion"
import { cn } from "cn"

import { useAnimeScrollScope } from "@/lib/use-anime-scroll-scope"

const faqs = [
  {
    question: "Who is the collective for?",
    answer:
      "Independent creatives, small studios, and leads who want shared projects without giving up ownership of their contribution.",
  },
  {
    question: "How does profit sharing work?",
    answer:
      "Each project defines a pool up front. Contributors receive a share based on role and hours, paid when the client pays — no deferred mystery math.",
  },
  {
    question: "Do I need a portfolio to join?",
    answer:
      "Yes. We review recent work and collaboration style. Membership is invitation-based so the roster stays sharp and accountable.",
  },
  {
    question: "Can I keep client work outside the collective?",
    answer:
      "Absolutely. Shared Creatives is an opt-in layer for projects you want to run together — your solo practice stays yours.",
  },
  {
    question: "What happens after I request an invite?",
    answer:
      "We review your note, schedule a short conversation, and place you on the next open cohort if it's a fit.",
  },
] as const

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
            Questions before you join.
          </h2>
          <p className="faq-intro mt-6 max-w-2xl text-lg leading-relaxed text-neutral-700 text-pretty sm:text-xl dark:text-neutral-300">
            Clear answers on membership, money, and how collaboration works day to day.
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
                <p className="pb-6 text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
                  {faq.answer}
                </p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
