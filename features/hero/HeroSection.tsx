"use client"

import { type CSSProperties } from "react"

import Prism from "@/components/Prism"
import { JoinModal } from "@/features/modal"
import { useScrollStage } from "@/lib/use-scroll-stage"

import { Laptop } from "./Laptop"

const stageVars = {
  "--p": "0",
  "--open": "0",
  "--copy": "1",
  "--hint": "1",
  "--word": "0",
  "--fade": "0",
  "--lift": "0",
} as CSSProperties

export function HeroSection() {
  const stage = useScrollStage<HTMLElement>()

  return (
    <section
      ref={stage}
      id="stage"
      aria-labelledby="hero-heading"
      className="relative h-[220svh] bg-neutral-950 text-white"
      style={stageVars}
    >
      <div className="sticky top-0 h-svh min-h-[560px] overflow-hidden">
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
          className="pointer-events-none absolute top-[18%] left-1/2 max-w-none -translate-x-1/2 font-heading leading-none font-medium tracking-[-0.04em] text-white/10 select-none"
          style={{
            fontSize: "clamp(4.5rem, 18vw, 12rem)",
            opacity: "calc(var(--word, 0) * 0.9)",
            transform: "translate3d(-50%, calc((1 - var(--lift, 0)) * 8vh), 0)",
          }}
        >
          Shared
        </div>

        <Laptop />

        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-neutral-950/20 via-transparent to-neutral-950/50"
          style={{ opacity: "calc(0.35 + var(--fade, 0) * 0.65)" }}
        />

        <div
          className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 text-center lg:px-10"
          style={{ opacity: "var(--copy, 1)" }}
        >
          <p className="font-heading text-2xl tracking-tight text-balance sm:text-3xl lg:text-4xl">
            Shared Creatives Collective
          </p>
          <h1
            id="hero-heading"
            className="mt-5 max-w-[18ch] font-heading text-4xl leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            Software you can stand behind.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 text-pretty sm:text-lg">
            Senior engineers, designers, and architects — 15+ years in — building durable product work for
            companies that refuse to ship vibe-coded liability.
          </p>
          <div className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4">
            <JoinModal intent="quote">
              <button
                type="button"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-cta bg-cta px-6 font-mono text-sm tracking-wide text-neutral-950 uppercase transition-colors hover:border-white hover:bg-white"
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

        <p
          className="pointer-events-none absolute inset-x-0 bottom-[12svh] text-center font-mono text-xs tracking-[0.16em] text-neutral-300 uppercase"
          style={{ opacity: "var(--hint, 1)" }}
        >
          Scroll ↓ to open
        </p>
      </div>
    </section>
  )
}
