"use client"

import { useAnimeScrollScope } from "@/lib/use-anime-scroll-scope"

export function CatchphraseSection() {
  const root = useAnimeScrollScope<HTMLElement>(({ animate, onScroll, rootElement }) => {
    animate(".catchphrase-line", {
      opacity: [0, 1],
      y: [48, 0],
      duration: 1100,
      ease: "outExpo",
      autoplay: onScroll({
        target: rootElement,
        enter: "bottom-=20% top",
        leave: "top bottom",
        repeat: false,
      }),
    })
  })

  return (
    <section
      ref={root}
      id="catchphrase"
      aria-label="Catchphrase"
      className="bg-accent relative overflow-hidden text-neutral-950"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/30 to-transparent"
      />
      <div className="relative mx-auto flex max-w-7xl items-center px-6 py-28 lg:px-10 lg:py-36">
        <p className="catchphrase-line font-heading max-w-5xl text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl lg:text-8xl">
          Make together.
          <br />
          Own together.
          <br />
          Earn together.
        </p>
      </div>
    </section>
  )
}
