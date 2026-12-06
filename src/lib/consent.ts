"use client"

import { useEffect, useState } from "react"

/**
 * The visitor's cookie choice, kept in this browser only (localStorage "shamza-cookie-consent"), as on
 * the Quality Care site.
 * "accepted": optional third-party content (a map, visitor statistics) may load.
 * "rejected": only what the site needs to work.
 * Today the site has no optional content, so neither choice changes anything yet. Anything added later
 * that sets cookies must wait for "accepted": use `useConsent()` and load it only when it returns "accepted".
 */
export type Consent = "accepted" | "rejected"

const KEY = "shamza-cookie-consent"
export const CONSENT_EVENT = "shamza-consent"
export const OPEN_SETTINGS_EVENT = "shamza-consent-open"

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const { choice } = JSON.parse(raw) as { choice: Consent }
    return choice === "accepted" || choice === "rejected" ? choice : null
  } catch {
    return null
  }
}

export function saveConsent(choice: Consent) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, at: new Date().toISOString() }))
  } catch {}
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }))
}

/** For the footer's "Cookie settings" link. */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))
}

/** The current choice, updated the moment the visitor changes it. Null until they answer. */
export function useConsent(): Consent | null {
  const [consent, setConsent] = useState<Consent | null>(null)
  useEffect(() => {
    setConsent(readConsent())
    const onChange = (e: Event) => setConsent((e as CustomEvent<Consent>).detail)
    window.addEventListener(CONSENT_EVENT, onChange)
    return () => window.removeEventListener(CONSENT_EVENT, onChange)
  }, [])
  return consent
}
