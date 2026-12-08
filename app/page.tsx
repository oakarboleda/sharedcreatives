import { Metadata } from "next"

import { CatchphraseSection } from "@/features/catchphrase"
import { FaqSection } from "@/features/faq"
import { FinalCtaSection } from "@/features/final-cta"
import { SiteFooter } from "@/features/footer"
import { SiteHeader } from "@/features/header"
import { HeroSection } from "@/features/hero"
import { PricingSection } from "@/features/pricing"
import { WhySection } from "@/features/why"
import { WorkSection } from "@/features/work"
import { buildHomepageJsonLd } from "@/lib/json-ld"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Shared Creatives Collective: Profit for All",
  description:
    "AI can write code. We engineer software. Build, secure, modernize, and maintain — including turning AI-generated prototypes into production-ready products. Start at hello@sharedcreatives.com.",
  alternates: {
    canonical: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Shared Creatives Collective: Profit for All",
    description: SITE.description,
    url: "/",
  },
}

export default function Web() {
  const jsonLd = buildHomepageJsonLd()

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <HeroSection />
      <WhySection />
      <WorkSection />
      <CatchphraseSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
      <SiteFooter />
    </>
  )
}
