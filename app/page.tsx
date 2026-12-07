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
    url: "https://next-enterprise.vercel.app/",
    images: [
      {
        width: 1200,
        height: 630,
        url: "https://raw.githubusercontent.com/Blazity/next-enterprise/main/.github/assets/project-logo.png",
      },
    ],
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
