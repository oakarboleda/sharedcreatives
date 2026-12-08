import { type Metadata } from "next"
import Link from "next/link"

import { SiteFooter } from "@/features/footer"
import { SiteHeader } from "@/features/header"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a conversation with Shared Creatives Collective at ${SITE.email}.`,
  alternates: {
    canonical: "/contact",
  },
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50">
        <article className="mx-auto max-w-3xl px-6 pt-28 pb-20 lg:px-10 lg:pt-32 lg:pb-28">
          <p className="text-accent font-mono text-sm tracking-[0.18em] uppercase">Contact</p>
          <h1 className="font-heading mt-5 text-4xl leading-tight tracking-tight text-balance sm:text-5xl">
            Start a conversation
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-neutral-700 dark:text-neutral-300">
            Tell us what you need to build, secure, modernize, or maintain. We’ll follow up with a clear path forward —
            whether you are starting from scratch or turning an AI prototype into production-ready software.
          </p>

          <div className="mt-10 flex flex-col gap-4 border border-neutral-200 bg-white p-6 sm:p-8 dark:border-neutral-800 dark:bg-neutral-900">
            <p className="font-mono text-xs tracking-[0.14em] text-neutral-500 uppercase">Email</p>
            <a
              href={`mailto:${SITE.email}`}
              className="font-heading hover:text-accent text-2xl tracking-tight text-neutral-900 transition-colors dark:text-neutral-50"
            >
              {SITE.email}
            </a>
            <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              Prefer the homepage form? Use{" "}
              <Link href="/#contact" className="hover:text-accent underline underline-offset-4 transition-colors">
                Start a conversation
              </Link>{" "}
              to open a quote request from your email client.
            </p>
          </div>

          <p className="mt-10 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            Looking for context first? Read{" "}
            <Link href="/about" className="hover:text-accent underline underline-offset-4 transition-colors">
              about our approach
            </Link>{" "}
            or browse{" "}
            <Link href="/#pricing" className="hover:text-accent underline underline-offset-4 transition-colors">
              typical pricing ranges
            </Link>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
