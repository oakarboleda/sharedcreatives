"use client"

import { useAnimeScrollScope } from "@/lib/use-anime-scroll-scope"

const projects = [
  {
    title: "Skater Stats",
    discipline: "Product · Sports data",
    year: "2026",
  },
  {
    title: "Verfico",
    discipline: "Product · Workforce",
    year: "2026",
  },
  {
    title: "We Bug Out",
    discipline: "Product · E-commerce",
    year: "2025",
  },
  {
    title: "2 UR Table",
    discipline: "Product · Food delivery",
    year: "2025",
  },
] as const

export function WorkSection() {
  const root = useAnimeScrollScope<HTMLElement>(({ animate, onScroll, stagger, rootElement }) => {
    animate(".work-intro", {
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

    animate(".work-item", {
      opacity: [0, 1],
      y: [36, 0],
      duration: 800,
      ease: "outExpo",
      delay: stagger(110),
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
      id="work"
      aria-labelledby="work-heading"
      className="bg-neutral-950 text-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="max-w-3xl">
          <p className="work-intro font-mono text-sm tracking-[0.18em] text-cta uppercase">Work</p>
          <h2
            id="work-heading"
            className="work-intro mt-5 font-heading text-4xl leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Selected work.
          </h2>
          <p className="work-intro mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300 text-pretty sm:text-xl">
            A sample of product and platform work delivered with Shared Creatives contributors. Client naming and
            case detail are subject to permission.
          </p>
        </div>

        <ul className="mt-16 divide-y divide-neutral-800 border-y border-neutral-800 lg:mt-20">
          {projects.map((project) => (
            <li
              key={project.title}
              className="work-item grid gap-3 py-8 sm:grid-cols-[1fr_auto_auto] sm:items-end sm:gap-8 sm:py-10"
            >
              <h3 className="font-heading text-2xl tracking-tight sm:text-3xl">{project.title}</h3>
              <p className="font-mono text-sm tracking-[0.14em] text-neutral-400 uppercase">
                {project.discipline}
              </p>
              <p className="font-mono text-sm tracking-[0.14em] text-neutral-500">{project.year}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
