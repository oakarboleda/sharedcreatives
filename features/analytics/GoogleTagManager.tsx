"use client"

import Script from "next/script"

type GoogleTagManagerProps = {
  gtmId: string
  enabled: boolean
}

/**
 * Loads the GTM container only after analytics consent is granted.
 */
export function GoogleTagManager({ gtmId, enabled }: GoogleTagManagerProps) {
  if (!enabled) {
    return null
  }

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
