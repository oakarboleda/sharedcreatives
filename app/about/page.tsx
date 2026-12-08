import { type Metadata } from "next"
import Link from "next/link"

import { SiteFooter } from "@/features/footer"
import { SiteHeader } from "@/features/header"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "About",
  description:
    "Shared Creatives Collective exists so the people who make the work can share in the upside — fair pay, clear credit, and engagement models that do not concentrate all value at the top.",
  alternates: {
    canonical: "/about",
  },
}

const reasons = [
  {
    title: "Makers create the value",
    body: "Culture and commerce still move because people make things — not because platforms package them.",
  },
  {
    title: "Profit should follow contribution",
    body: "When upside pools at the top, collaboration thins out. Shared profit keeps people in the work.",
  },
  {
    title: "Shared upside compounds",
    body: "We structure work so contributors can share in the value they create — not just bill hours and walk away.",
  },
] as const

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50">
        <article className="mx-auto max-w-3xl px-6 pt-28 pb-20 lg:px-10 lg:pt-32 lg:pb-28">
          <p className="text-accent font-mono text-sm tracking-[0.18em] uppercase">About</p>
          <h1 className="font-heading mt-5 text-4xl leading-tight tracking-tight text-balance sm:text-5xl">
            {SITE.name}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-neutral-700 dark:text-neutral-300">
            {SITE.shortDescription}
          </p>
          <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
            {SITE.tagline} We exist so the people who make the work can share in the upside — through fair pay, clear
            credit, and engagement models that do not concentrate all value at the top.
          </p>

          <h2 className="font-heading mt-14 text-2xl tracking-tight sm:text-3xl">Why we exist</h2>
          <ol className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
            {reasons.map((reason, index) => (
              <li key={reason.title} className="grid gap-3 py-8 sm:grid-cols-[4rem_1fr] sm:gap-8">
                <span className="font-mono text-sm tracking-[0.16em] text-neutral-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-xl tracking-tight sm:text-2xl">{reason.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">{reason.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-12 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            Ready to talk?{" "}
            <Link href="/contact" className="underline underline-offset-4 transition-colors hover:text-accent">
              Contact us
            </Link>{" "}
            or email{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="hover:text-accent underline underline-offset-4 transition-colors"
            >
              {SITE.email}
            </a>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
