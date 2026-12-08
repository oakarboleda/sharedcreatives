"use client"

import { cn } from "cn"
import { ArrowDownRight, Menu, X } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { JoinModal } from "@/features/modal"

import { Logo } from "./Logo"
import { ThemeToggle } from "./ThemeToggle"

const links = [
  { href: "/about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const

function CornerFillet({ side }: { side: "left" | "right" }) {
  return (
    <svg
      className={cn(
        "pointer-events-none absolute top-0 text-neutral-950 max-[850px]:hidden",
        side === "left" ? "-left-12 rotate-180" : "-right-12 rotate-90"
      )}
      width="50"
      height="50"
      viewBox="0 0 50 50"
      fill="none"
      aria-hidden="true"
    >
      <path d="M0 0C0 37.3 9 50 50 50H0V0Z" fill="currentColor" />
    </svg>
  )
}

function ConversationCta({ className }: { className?: string }) {
  return (
    <JoinModal intent="quote">
      <button
        type="button"
        className={cn(
          "group bg-cta inline-flex h-11 max-w-full items-stretch rounded-xl p-1 text-neutral-950",
          className
        )}
      >
        <span className="flex min-w-0 flex-1 items-center rounded-lg bg-neutral-50 px-4 text-left text-sm font-medium">
          Start a conversation
        </span>
        <span className="flex aspect-square h-full shrink-0 items-center justify-center">
          <ArrowDownRight
            className="size-4 transition-transform duration-300 group-hover:-rotate-45"
            aria-hidden="true"
          />
        </span>
      </button>
    </JoinModal>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header
      className={cn(
        "site-header-enter fixed top-0 left-1/2 z-50 w-full max-w-5xl rounded-b-4xl bg-neutral-950",
        "max-[1100px]:max-w-2xl max-[850px]:right-0 max-[850px]:left-0",
        "max-[850px]:max-w-none max-[850px]:overflow-hidden max-[850px]:rounded-none max-[850px]:rounded-b-4xl"
      )}
    >
      <div className="flex h-20 items-center justify-between px-4 max-[850px]:h-16 max-[850px]:px-6">
        <Link
          href="/"
          className="ml-4 flex items-center gap-2 max-[850px]:ml-0"
          aria-label="Shared Creatives Collective — home"
          onClick={() => setOpen(false)}
        >
          <Logo className="inline-flex items-center gap-2" />
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1 max-[850px]:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-neutral-50/80 transition-colors hover:bg-white/5 hover:text-neutral-50 max-[1100px]:px-3"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 max-[850px]:hidden">
          <Link
            href="/#work"
            className="text-sm font-medium text-neutral-50/80 transition-colors hover:text-neutral-50"
          >
            See work
          </Link>
          <ThemeToggle />
          <ConversationCta />
        </div>

        <button
          type="button"
          className="hidden size-10 items-center justify-center max-[850px]:flex"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5 text-neutral-50" /> : <Menu className="size-5 text-neutral-50" />}
        </button>
      </div>

      <div className={cn("border-t border-white/10 px-6 pt-2 pb-6", open ? "max-[850px]:block" : "hidden")}>
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-3 text-sm font-medium text-neutral-50/90 transition-colors hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 flex items-center gap-3">
          <ThemeToggle />
          <ConversationCta className="min-w-0 flex-1" />
        </div>
      </div>

      <CornerFillet side="left" />
      <CornerFillet side="right" />
    </header>
  )
}
