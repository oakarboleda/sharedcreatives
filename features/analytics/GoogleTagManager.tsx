"use client"

import Script from "next/script"

type GoogleTagManagerProps = {
  gtmId: string
}

/**
 * Loads GTM whenever the container ID is configured. Consent Mode (defaults denied)
 * keeps analytics storage off until the visitor Accepts — required for Google tag
 * detection while staying EU/UK-ready.
 */
export function GoogleTagManager({ gtmId }: GoogleTagManagerProps) {
  return (
    <Script id="gtm" strategy="afterInteractive">{`
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');
`}</Script>
  )
}
