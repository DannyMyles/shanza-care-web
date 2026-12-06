"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Cookie, X } from "lucide-react"

const KEY = "shamza-cookie-notice"

/**
 * A slim notice on the first visit: the site sets no cookies, so there is nothing to accept, only a note
 * to read. Closing it is remembered in local storage (not a cookie) so it doesn't come back. Replace this
 * with a real consent banner before adding analytics or any embed that sets cookies.
 */
export function CookieNotice() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    try {
      setShow(localStorage.getItem(KEY) !== "seen")
    } catch {
      setShow(true)
    }
  }, [])

  const close = () => {
    setShow(false)
    try {
      localStorage.setItem(KEY, "seen")
    } catch {}
  }

  if (!show) return null
  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed bottom-4 left-4 right-[5.5rem] z-40 animate-rise rounded-lg bg-white p-4 shadow-lift sm:right-auto sm:max-w-md sm:p-5 md:bottom-6 md:left-6"
    >
      <div className="flex items-start gap-3">
        <span className="hidden size-9 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800 sm:grid">
          <Cookie className="size-4" strokeWidth={1.75} aria-hidden />
        </span>
        <p className="flex-1 text-sm leading-relaxed text-slate">
          This website doesn&apos;t use tracking or advertising cookies.{" "}
          <Link href="/cookie-policy/" className="font-semibold text-brand-800 underline underline-offset-4 hover:text-ink">Cookie Policy</Link>
        </p>
        <button type="button" onClick={close} aria-label="Close cookie notice" className="-m-2 grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-mist hover:text-ink sm:hidden">
          <X className="size-4" aria-hidden />
        </button>
      </div>
      <button
        type="button"
        onClick={close}
        className="mt-4 hidden min-h-10 items-center bg-brand-100 px-5 text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-brand-800 transition-colors hover:bg-brand-200 sm:ml-12 sm:inline-flex"
      >
        OK, got it
      </button>
    </div>
  )
}
