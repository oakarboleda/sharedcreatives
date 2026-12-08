"use client"

import Link from "next/link"
import { useEffect, useState, useSyncExternalStore } from "react"

import {
  type AnalyticsConsent,
  readAnalyticsConsent,
  subscribeAnalyticsConsent,
  subscribeCookieSettings,
  updateGoogleConsent,
  writeAnalyticsConsent,
} from "./consent"
import { GoogleTagManager } from "./GoogleTagManager"

type CookieConsentBannerProps = {
  gtmId: string
}

function getServerConsent(): AnalyticsConsent | null {
  return null
}

function subscribeClientReady() {
  return () => {}
}

function getClientReady() {
  return true
}

function getServerReady() {
  return false
}

export function CookieConsentBanner({ gtmId }: CookieConsentBannerProps) {
  const ready = useSyncExternalStore(subscribeClientReady, getClientReady, getServerReady)
  const consent = useSyncExternalStore(subscribeAnalyticsConsent, readAnalyticsConsent, getServerConsent)
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    return subscribeCookieSettings(() => {
      setSettingsOpen(true)
    })
  }, [])

  useEffect(() => {
    if (consent === "granted") {
      updateGoogleConsent("granted")
    } else if (consent === "denied") {
      updateGoogleConsent("denied")
    }
  }, [consent])

  const showBanner = ready && (settingsOpen || consent === null)

  function choose(next: AnalyticsConsent) {
    writeAnalyticsConsent(next)
    updateGoogleConsent(next)
    setSettingsOpen(false)
  }

  return (
    <>
      <GoogleTagManager gtmId={gtmId} />
      {showBanner ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-consent-title"
          aria-describedby="cookie-consent-desc"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-800 bg-neutral-950 text-white"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-5 sm:flex-row sm:items-end sm:justify-between lg:px-10">
            <div className="max-w-2xl">
              <p id="cookie-consent-title" className="font-heading text-lg tracking-tight">
                Analytics cookies
              </p>
              <p id="cookie-consent-desc" className="mt-2 text-sm leading-relaxed text-neutral-400">
                We load Google Tag Manager so measurement can work after you choose. Analytics storage stays off until
                you Accept; advertising cookies stay off. Read the{" "}
                <Link href="/privacy" className="hover:text-cta text-neutral-300 underline underline-offset-2">
                  Privacy Notice
                </Link>{" "}
                for details. You can change this later under Cookie settings.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <button
                type="button"
                onClick={() => choose("denied")}
                className="border border-neutral-700 px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-neutral-200 uppercase transition-colors hover:border-neutral-500 hover:text-white"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => choose("granted")}
                className="bg-cta px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-neutral-950 uppercase transition-opacity hover:opacity-90"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
