"use client"

import { cn } from "cn"
import { useState } from "react"

import { JoinModal } from "@/features/modal"
import { engagements } from "@/lib/engagements"
import { useAnimeScrollScope } from "@/lib/use-anime-scroll-scope"

type EngagementId = keyof typeof engagements

export function PricingSection() {
  const [engagement, setEngagement] = useState<EngagementId>("project")
  const active = engagements[engagement]

  const root = useAnimeScrollScope<HTMLElement>(({ animate, onScroll, stagger, rootElement }) => {
    animate(".pricing-intro", {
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

    animate(".pricing-plan", {
      opacity: [0, 1],
      y: [40, 0],
      duration: 850,
      ease: "outExpo",
      delay: stagger(120),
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
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="max-w-3xl">
          <p className="pricing-intro text-accent font-mono text-sm tracking-[0.18em] uppercase">Pricing</p>
          <h2
            id="pricing-heading"
            className="pricing-intro font-heading mt-5 text-4xl leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Software built by people who have shipped for 15+ years.
          </h2>
          <p className="pricing-intro mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-neutral-700 sm:text-xl dark:text-neutral-300">
            Companies come to us when they need real engineers, designers, and architects — not a vibe-coded site that
            becomes a liability. We price to your needs, and we still give you clear timelines and budgets up front.
          </p>
        </div>

        <div className="pricing-intro mt-12 lg:mt-14">
          <div
            role="group"
            aria-label="Engagement type"
            className="relative inline-grid grid-cols-2 rounded-full border border-neutral-200/80 bg-white p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.04)] dark:border-neutral-700 dark:bg-neutral-900"
          >
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-neutral-100 transition-transform duration-300 ease-out dark:bg-neutral-800",
                engagement === "retainer" && "translate-x-full"
              )}
            />
            <button
              type="button"
              aria-pressed={engagement === "project"}
              onClick={() => setEngagement("project")}
              className="relative z-10 min-h-11 min-w-[9.5rem] rounded-full px-6 text-center text-sm text-neutral-600 transition-colors sm:min-w-[11rem] sm:text-base dark:text-neutral-300"
            >
              Single project
            </button>
            <button
              type="button"
              aria-pressed={engagement === "retainer"}
              onClick={() => setEngagement("retainer")}
              className="relative z-10 min-h-11 min-w-[9.5rem] rounded-full px-6 text-center text-sm text-neutral-600 transition-colors sm:min-w-[11rem] sm:text-base dark:text-neutral-300"
            >
              Recurring
            </button>
          </div>
        </div>

        <div className="mt-12 max-w-3xl lg:mt-16">
          <p className="font-mono text-sm tracking-[0.18em] text-neutral-500 uppercase">{active.eyebrow}</p>
          <h3 className="font-heading mt-3 text-2xl tracking-tight text-balance sm:text-3xl">{active.headline}</h3>
          <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
            {active.body}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {active.options.map((option, index) => (
            <article
              key={`${engagement}-${option.name}`}
              className={cn(
                "pricing-plan flex flex-col border p-6 sm:p-8",
                index === 1
                  ? "dark:border-cta border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-900"
              )}
            >
              <h4 className="font-heading text-2xl tracking-tight">{option.name}</h4>
              <p
                className={cn(
                  "mt-3 text-sm leading-relaxed",
                  index === 1 ? "text-neutral-300" : "text-neutral-600 dark:text-neutral-300"
                )}
              >
                {option.description}
              </p>

              <dl className="mt-8 grid gap-4 border-t pt-6 sm:grid-cols-2 dark:border-neutral-700">
                <div>
                  <dt
                    className={cn(
                      "font-mono text-xs tracking-[0.14em] uppercase",
                      index === 1 ? "text-neutral-400" : "text-neutral-500"
                    )}
                  >
                    Timeline
                  </dt>
                  <dd className="font-heading mt-2 text-xl tracking-tight">{option.timeline}</dd>
                </div>
                <div>
                  <dt
                    className={cn(
                      "font-mono text-xs tracking-[0.14em] uppercase",
                      index === 1 ? "text-neutral-400" : "text-neutral-500"
                    )}
                  >
                    Budget
                  </dt>
                  <dd className="font-heading mt-2 text-xl tracking-tight">{option.budget}</dd>
                </div>
              </dl>

              <ul
                className={cn(
                  "mt-8 flex flex-1 flex-col gap-3 text-sm leading-relaxed",
                  index === 1 ? "text-neutral-200" : "text-neutral-700 dark:text-neutral-300"
                )}
              >
                {option.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="mt-8">
                <JoinModal intent="quote" plan={option.name}>
                  <button
                    type="button"
                    className={cn(
                      "inline-flex min-h-12 w-full items-center justify-center border px-5",
                      "font-mono text-sm tracking-wide uppercase transition-colors",
                      index === 1
                        ? "border-cta bg-cta text-neutral-900 hover:border-white hover:bg-white"
                        : "border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-white"
                    )}
                  >
                    Request a quote
                  </button>
                </JoinModal>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">{active.note}</p>
      </div>
    </section>
  )
}
