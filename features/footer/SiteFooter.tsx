import Link from "next/link"

import { env } from "@/env.mjs"
import { CookieSettingsButton } from "@/features/analytics"
import { SITE } from "@/lib/site"

const links = [
  { href: "/about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const

export function SiteFooter() {
  const showCookieSettings = Boolean(env.NEXT_PUBLIC_GTM_ID)

  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-14 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-16">
        <div className="max-w-md">
          <p className="font-heading text-2xl tracking-tight sm:text-3xl">{SITE.name}</p>
          <p className="mt-3 text-base leading-relaxed text-neutral-400">
            AI can write code. We engineer software — and we use AI to support people, not replace them.
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="hover:text-cta mt-5 inline-block font-mono text-sm tracking-[0.08em] text-neutral-300 transition-colors"
          >
            {SITE.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-cta font-mono text-sm tracking-[0.14em] text-neutral-300 uppercase transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-neutral-900">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>© 2026 Shared Creatives Collective</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-cta font-mono text-xs tracking-[0.14em] text-neutral-400 uppercase transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {showCookieSettings ? (
                <li>
                  <CookieSettingsButton />
                </li>
              ) : null}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
