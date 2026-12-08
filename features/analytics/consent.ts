export const ANALYTICS_CONSENT_KEY = "scc-analytics-consent"
export const ANALYTICS_CONSENT_EVENT = "scc-analytics-consent"
export const COOKIE_SETTINGS_EVENT = "scc-cookie-settings"

export type AnalyticsConsent = "granted" | "denied"

export type ConsentModeState = {
  analytics_storage: AnalyticsConsent
  ad_storage: "denied"
  ad_user_data: "denied"
  ad_personalization: "denied"
}

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

export function consentModeState(analytics: AnalyticsConsent): ConsentModeState {
  return {
    analytics_storage: analytics,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  }
}

export function readAnalyticsConsent(): AnalyticsConsent | null {
  if (typeof window === "undefined") {
    return null
  }
  try {
    const value = window.localStorage.getItem(ANALYTICS_CONSENT_KEY)
    if (value === "granted" || value === "denied") {
      return value
    }
  } catch {
    return null
  }
  return null
}

export function writeAnalyticsConsent(value: AnalyticsConsent) {
  window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value)
  window.dispatchEvent(new Event(ANALYTICS_CONSENT_EVENT))
}

export function subscribeAnalyticsConsent(onStoreChange: () => void) {
  window.addEventListener(ANALYTICS_CONSENT_EVENT, onStoreChange)
  window.addEventListener("storage", onStoreChange)
  return () => {
    window.removeEventListener(ANALYTICS_CONSENT_EVENT, onStoreChange)
    window.removeEventListener("storage", onStoreChange)
  }
}

export function updateGoogleConsent(analytics: AnalyticsConsent) {
  if (typeof window.gtag !== "function") {
    return
  }
  window.gtag("consent", "update", consentModeState(analytics))
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))
}

export function subscribeCookieSettings(onOpen: () => void) {
  window.addEventListener(COOKIE_SETTINGS_EVENT, onOpen)
  return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, onOpen)
}

/** Inline head script: dataLayer + gtag stub + Consent Mode defaults (all denied). */
export const CONSENT_DEFAULTS_SCRIPT = `(function(){window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',${JSON.stringify(consentModeState("denied"))});})();`
