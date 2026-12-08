import { cn } from "cn"
import { type Metadata } from "next"
import { Inter, JetBrains_Mono, Manrope } from "next/font/google"

import { env } from "@/env.mjs"
import { ConsentDefaultsScript, CookieConsentBanner } from "@/features/analytics"
import { SITE, SITE_URL } from "@/lib/site"
import { THEME_INIT_SCRIPT } from "@/lib/theme"

import "@/styles/tailwind.css"

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] })
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Shared Creatives Collective: Profit for All",
    template: "%s | Shared Creatives Collective",
  },
  description: SITE.description,
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gtmId = env.NEXT_PUBLIC_GTM_ID

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(manrope.variable, inter.variable, jetbrainsMono.variable, "antialiased")}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {gtmId ? <ConsentDefaultsScript /> : null}
      </head>
      <body className="bg-neutral-50 font-sans text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50">
        {children}
        {gtmId ? <CookieConsentBanner gtmId={gtmId} /> : null}
      </body>
    </html>
  )
}
