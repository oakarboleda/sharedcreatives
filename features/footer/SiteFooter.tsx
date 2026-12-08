const links = [
  { href: "#why", label: "Why" },
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-14 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-16">
        <div className="max-w-md">
          <p className="font-heading text-2xl tracking-tight sm:text-3xl">Shared Creatives Collective</p>
          <p className="mt-3 text-base leading-relaxed text-neutral-400">
            Profit for all. A shared practice for makers who want ownership with the work.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono text-sm tracking-[0.14em] text-neutral-300 uppercase transition-colors hover:text-cta"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-neutral-900">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>© 2026 Shared Creatives Collective</p>
          <p className="font-mono text-xs tracking-[0.14em] uppercase">Profit · for · all</p>
        </div>
      </div>
    </footer>
  )
}
