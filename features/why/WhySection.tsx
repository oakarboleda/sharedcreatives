"use client"

import { animate, createScope, onScroll, stagger } from "animejs"
import { useEffect, useRef } from "react"

const reasons = [
  {
    title: "Makers create the value",
    body: "Culture and commerce still move because people make things — not because platforms package them.",
  },
  {
    title: "Profit should follow contribution",
    body: "When upside pools at the top, collaboration thins out. Shared profit keeps people in the work.",
  },
  {
    title: "Shared upside compounds",
    body: "We structure work so contributors can share in the value they create — not just bill hours and walk away.",
  },
] as const

export function WhySection() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const rootElement = root.current
    if (!rootElement) {
      return
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    const scope = createScope({ root }).add(() => {
      animate(".why-intro", {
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

      animate(".why-reason", {
        opacity: [0, 1],
        y: [40, 0],
        duration: 850,
        ease: "outExpo",
        delay: stagger(140),
        autoplay: onScroll({
          target: rootElement,
          enter: "bottom-=8% top",
          leave: "top bottom",
          repeat: false,
        }),
      })
    })

    return () => {
      scope.revert()
    }
  }, [])

  return (
    <section
      ref={root}
      id="why"
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-neutral-50 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-neutral-100 to-transparent dark:hidden"
      />
      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="max-w-3xl">
          <p className="why-intro text-accent font-mono text-sm tracking-[0.18em] uppercase">Why we exist</p>
          <h2
            id="why-heading"
            className="why-intro font-heading mt-5 text-4xl leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Profit for all, not a few.
          </h2>
          <p className="why-intro mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-neutral-700 sm:text-xl dark:text-neutral-300">
            Shared Creatives Collective exists so the people who make the work can share in the upside — through fair
            pay, clear credit, and engagement models that do not concentrate all value at the top.
          </p>
        </div>

        <ol className="mt-16 max-w-4xl divide-y divide-neutral-200 border-y border-neutral-200 lg:mt-20 dark:divide-neutral-700 dark:border-neutral-700">
          {reasons.map((reason, index) => (
            <li key={reason.title} className="why-reason grid gap-4 py-8 sm:grid-cols-[5rem_1fr] sm:gap-10 sm:py-10">
              <span className="font-mono text-sm tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-heading text-2xl tracking-tight text-neutral-900 sm:text-3xl dark:text-neutral-50">
                  {reason.title}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
                  {reason.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
