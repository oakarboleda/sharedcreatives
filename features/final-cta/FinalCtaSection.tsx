"use client"

import { Button } from "@/components/Button"
import { JoinModal } from "@/features/modal"
import { useAnimeScrollScope } from "@/lib/use-anime-scroll-scope"

export function FinalCtaSection() {
  const root = useAnimeScrollScope<HTMLElement>(({ animate, onScroll, stagger, rootElement }) => {
    animate(".final-cta-item", {
      opacity: [0, 1],
      y: [32, 0],
      duration: 950,
      ease: "outExpo",
      delay: stagger(100),
      autoplay: onScroll({
        target: rootElement,
        enter: "bottom-=16% top",
        leave: "top bottom",
        repeat: false,
      }),
    })
  })

  return (
    <section
      ref={root}
      id="contact"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-neutral-950 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-neutral-900 to-transparent"
      />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 px-6 py-28 lg:px-10 lg:py-36">
        <p className="final-cta-item text-cta font-mono text-sm tracking-[0.18em] uppercase">Start</p>
        <h2
          id="final-cta-heading"
          className="final-cta-item font-heading max-w-4xl text-4xl leading-tight tracking-tight text-balance sm:text-5xl lg:text-7xl"
        >
          Ready to build something you can stand behind?
        </h2>
        <p className="final-cta-item max-w-2xl text-lg leading-relaxed text-pretty text-neutral-300 sm:text-xl">
          Tell us what you need shipped. We’ll match senior engineers, designers, and architects to the project and
          follow up with a clear path forward — or email{" "}
          <a
            href="mailto:hello@sharedcreatives.com"
            className="hover:decoration-cta text-white underline decoration-neutral-500 underline-offset-4 transition-colors"
          >
            hello@sharedcreatives.com
          </a>
          .
        </p>
        <div className="final-cta-item flex flex-wrap items-center gap-4">
          <JoinModal intent="quote">
            <button
              type="button"
              className="border-cta bg-cta inline-flex min-h-14 min-w-32 items-center justify-center border px-6 font-mono text-base tracking-wide text-neutral-900 uppercase transition-colors hover:border-white hover:bg-white"
            >
              Start a conversation
            </button>
          </JoinModal>
          <Button href="#work" intent="secondary" size="lg">
            See the work
          </Button>
        </div>
      </div>
    </section>
  )
}
