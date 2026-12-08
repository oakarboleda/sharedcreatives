"use client"

import * as Accordion from "@radix-ui/react-accordion"
import { cn } from "cn"

import { faqs } from "@/lib/faqs"
import { useAnimeScrollScope } from "@/lib/use-anime-scroll-scope"

const answerClass = "text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300"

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
          <p className="faq-intro text-accent font-mono text-sm tracking-[0.18em] uppercase">FAQ</p>
          <h2
            id="faq-heading"
            className="faq-intro font-heading mt-5 text-4xl leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Questions about engineering with us.
          </h2>
          <p className="faq-intro mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-neutral-700 sm:text-xl dark:text-neutral-300">
            How we engage, who does the work, and how we use AI to support people — not replace them.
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
                      "font-heading hover:text-accent text-xl tracking-tight transition-colors sm:text-2xl"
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
                <div className={cn("pb-6", answerClass)}>
                  {faq.bullets ? (
                    <div className="flex flex-col gap-4">
                      {faq.paragraphs.slice(0, -1).map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      {faq.introBeforeBullets ? <p>{faq.introBeforeBullets}</p> : null}
                      <ul className="flex list-disc flex-col gap-3 pl-5">
                        {faq.bullets.map((bullet) => (
                          <li key={bullet.label}>
                            <span className="font-medium text-neutral-800 dark:text-neutral-100">{bullet.label}:</span>{" "}
                            {bullet.text}
                          </li>
                        ))}
                      </ul>
                      {faq.paragraphs.at(-1) ? <p>{faq.paragraphs.at(-1)}</p> : null}
                    </div>
                  ) : (
                    faq.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                  )}
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
