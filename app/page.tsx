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
  description:
    "Senior engineers, designers, and architects building durable product and platform work. Typical project ranges and month-to-month support — start a conversation at hello@sharedcreatives.com.",
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    title: "Shared Creatives Collective: Profit for All",
    description:
      "Senior engineers, designers, and architects building durable product and platform work for companies that need software they can stand behind.",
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
