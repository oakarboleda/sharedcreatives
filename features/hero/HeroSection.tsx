"use client"

import Prism from "@/components/Prism"
import { JoinModal } from "@/features/modal"

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative min-h-svh overflow-hidden bg-neutral-950 text-white"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <Prism
          animationType="rotate"
          timeScale={0.3}
          height={2.2}
          baseWidth={9}
          scale={2.8}
          hueShift={0}
          colorFrequency={1.2}
          glow={0.4}
          className="h-full w-full"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-neutral-950/20 via-transparent to-neutral-950/55"
      />

      <div className="relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col items-center justify-center px-6 py-28 text-center lg:px-10">
        <p className="font-heading text-2xl tracking-tight text-balance sm:text-3xl lg:text-4xl">
          Shared Creatives Collective
        </p>
        <h1
          id="hero-heading"
          className="font-heading mt-5 max-w-[20ch] text-4xl leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl"
        >
          AI can write code. We engineer software.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-pretty text-neutral-300 sm:text-lg">
          We help businesses build, secure, modernize and maintain software — from greenfield and existing apps to
          turning AI-generated prototypes into production-ready products.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <JoinModal intent="quote">
            <button
              type="button"
              className="border-cta bg-cta inline-flex min-h-12 items-center justify-center rounded-full border px-6 font-mono text-sm tracking-wide text-neutral-950 uppercase transition-colors hover:border-white hover:bg-white"
            >
              Start a conversation
            </button>
          </JoinModal>
          <a
            href="#pricing"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-neutral-400 bg-transparent px-6 font-mono text-sm tracking-wide text-white uppercase transition-colors hover:border-white hover:bg-white/10"
          >
            See pricing
          </a>
        </div>
      </div>
    </section>
  )
}
