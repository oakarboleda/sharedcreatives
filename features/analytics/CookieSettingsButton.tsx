"use client"

import { openCookieSettings } from "./consent"

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className="hover:text-cta font-mono text-xs tracking-[0.14em] text-neutral-400 uppercase transition-colors"
    >
      Cookie settings
    </button>
  )
}
