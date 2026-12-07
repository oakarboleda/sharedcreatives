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

export const metadata: Metadata = {
  title: "Shared Creatives Collective: Profit for All",
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Shared Creatives Collective: Profit for All",
  },
}

export default function Web() {
  return (
    <>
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
