import { allPricingOptions, engagements } from "@/lib/engagements"
import { faqAnswerText, faqs } from "@/lib/faqs"
import { SITE } from "@/lib/site"

export function buildHomepageJsonLd() {
  const organizationId = `${SITE.url}/#organization`
  const websiteId = `${SITE.url}/#website`

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE.name,
        url: SITE.url,
        email: SITE.email,
        description: SITE.description,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: SITE.email,
          url: `${SITE.url}/contact`,
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        publisher: { "@id": organizationId },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/#faq`,
        url: `${SITE.url}/#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faqAnswerText(item),
          },
        })),
      },
      {
        "@type": "Service",
        "@id": `${SITE.url}/#services`,
        name: "Software engineering services",
        serviceType: "Build, secure, modernize, and maintain software",
        provider: { "@id": organizationId },
        description: SITE.description,
        areaServed: "Worldwide",
        url: `${SITE.url}/#pricing`,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Engagement options",
          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: engagements.project.label,
              itemListElement: engagements.project.options.map((option) => ({
                "@type": "Offer",
                name: option.name,
                description: option.description,
                url: `${SITE.url}/#pricing`,
                priceCurrency: option.priceCurrency,
                price: String(option.lowPrice),
                priceSpecification: {
                  "@type": "PriceSpecification",
                  priceCurrency: option.priceCurrency,
                  minPrice: option.lowPrice,
                  maxPrice: option.highPrice,
                },
              })),
            },
            {
              "@type": "OfferCatalog",
              name: engagements.retainer.label,
              itemListElement: engagements.retainer.options.map((option) => ({
                "@type": "Offer",
                name: option.name,
                description: option.description,
                url: `${SITE.url}/#pricing`,
                priceCurrency: option.priceCurrency,
                price: String(option.lowPrice),
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  priceCurrency: option.priceCurrency,
                  price: option.lowPrice,
                  billingDuration: option.billingDuration,
                },
              })),
            },
          ],
        },
      },
      ...allPricingOptions.map((option) => ({
        "@type": "Offer",
        "@id": `${SITE.url}/#offer-${option.name.toLowerCase().replaceAll(/\s+/g, "-")}`,
        name: option.name,
        description: option.description,
        url: `${SITE.url}/#pricing`,
        priceCurrency: option.priceCurrency,
        price: String(option.lowPrice),
        seller: { "@id": organizationId },
      })),
    ],
  }
}
