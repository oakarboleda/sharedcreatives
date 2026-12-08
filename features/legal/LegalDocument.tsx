import { type ReactNode } from "react"

import { SiteFooter } from "@/features/footer"
import { SiteHeader } from "@/features/header"

type LegalDocumentProps = {
  title: string
  updated: string
  children: ReactNode
}

export function LegalDocument({ title, updated, children }: LegalDocumentProps) {
  return (
    <>
      <SiteHeader />
      <main className="bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50">
        <article className="mx-auto max-w-3xl px-6 pt-28 pb-20 lg:px-10 lg:pt-32 lg:pb-28">
          <p className="font-mono text-sm tracking-[0.18em] text-accent uppercase">Legal</p>
          <h1 className="mt-5 font-heading text-4xl leading-tight tracking-tight text-balance sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">Last updated: {updated}</p>
          <div className="legal-prose mt-10 flex flex-col gap-6 text-base leading-relaxed text-neutral-700 dark:text-neutral-300 [&_h2]:mt-4 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:tracking-tight [&_h2]:text-neutral-900 dark:[&_h2]:text-neutral-50 [&_h3]:mt-2 [&_h3]:font-heading [&_h3]:text-xl [&_h3]:tracking-tight [&_h3]:text-neutral-900 dark:[&_h3]:text-neutral-50 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5 [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-colors hover:[&_a]:text-accent">
            {children}
          </div>
          <p className="mt-12 border-t border-neutral-200 pt-6 text-sm text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
            Draft for owner and counsel review. This page is not legal advice and does not certify compliance.
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
