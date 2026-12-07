"use client"

import { cn } from "cn"

import { JoinModal } from "@/features/modal"

import { Logo } from "./Logo"
import { ThemeSlider } from "./ThemeSlider"

export function SiteHeader() {
  return (
    <header
      id="top"
      className="sticky top-0 z-30 border-b border-neutral-800 bg-neutral-950/95 text-white backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3 lg:px-10">
        <a
          href="#top"
          className="inline-flex items-center gap-3 transition-opacity hover:opacity-80"
          aria-label="Shared Creatives Collective — back to top"
        >
          <Logo className="inline-flex items-center gap-3" />
        </a>

        <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-5">
          <a
            href="#pricing"
            className="font-mono text-[0.65rem] tracking-[0.14em] text-neutral-300 uppercase transition-colors hover:text-white sm:text-xs"
          >
            Pricing
          </a>

          <JoinModal intent="quote">
            <button
              type="button"
              className={cn(
                "inline-flex min-h-10 items-center justify-center border border-cta bg-cta px-3 sm:min-h-11 sm:px-4",
                "font-mono text-[0.65rem] tracking-[0.12em] text-neutral-950 uppercase transition-colors",
                "hover:border-white hover:bg-white sm:text-xs"
              )}
            >
              <span className="sm:hidden">Talk</span>
              <span className="hidden sm:inline">Start a conversation</span>
            </button>
          </JoinModal>

          <ThemeSlider />
        </nav>
      </div>
    </header>
  )
}
