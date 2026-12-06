"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronRight, X } from "lucide-react"
import { cn } from "./cn"
import { WhatsAppIcon } from "./icons"
import { whatsappLink } from "@/content/site"

const options = [
  { label: "Check if a medicine is in stock", text: "Hello Shamza Care, do you have this medicine in stock? " },
  { label: "Send a prescription", text: "Hello Shamza Care, I'd like to send a prescription. I'll attach a photo." },
  { label: "Book a consultation", text: "Hello Shamza Care, I'd like to book a consultation." },
  { label: "Ask about a lab test", text: "Hello Shamza Care, I'd like to ask about a lab test: " },
  { label: "Ask a pharmacist", text: "Hello Shamza Care, I have a question for a pharmacist: " },
]

/** Floating WhatsApp button with quick messages, as on the Quality Care site, in Shamza's blue. */
export function WhatsAppWidget() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLElement>(null)

  // On the homepage the button waits until the visitor scrolls past the opening screen, where it would
  // sit on the contact panel; on every other page it shows straight away.
  const [pastHero, setPastHero] = useState(true)
  useEffect(() => {
    if (pathname !== "/") return setPastHero(true)
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.5)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [pathname])
  const shown = open || pastHero

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("mousedown", onClick)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("mousedown", onClick)
    }
  }, [open])

  return (
    <aside
      aria-label="WhatsApp chat"
      ref={panelRef}
      className={cn(
        "wa-widget fixed bottom-4 right-4 z-40 flex flex-col items-end transition-[opacity,translate] duration-300 md:bottom-6 md:right-6",
        shown ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
      aria-hidden={!shown || undefined}
      inert={!shown || undefined}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="whatsapp-panel"
            role="dialog"
            aria-label="Chat with Shamza Care on WhatsApp"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{ transformOrigin: "bottom right" }}
            className="mb-3 max-h-[calc(100svh-7rem)] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto rounded-lg bg-white shadow-lift ring-1 ring-black/5"
          >
            <div className="band-navy flex items-center gap-3 px-5 py-4 text-white">
              <Image src="/images/brand/shamza-mark.svg" alt="" width={120} height={120} className="size-11 rounded-full bg-white p-1.5" unoptimized />
              <div className="min-w-0 flex-1">
                <p className="font-bold leading-tight">Shamza Care</p>
                <p className="text-sm text-white/75">Chat with us on WhatsApp</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid size-9 place-items-center rounded-full hover:bg-white/10">
                <X className="size-5" />
              </button>
            </div>
            <div className="bg-paper px-4 py-4">
              <p className="max-w-[85%] rounded-lg rounded-tl-none bg-white px-4 py-3 text-[0.95rem] leading-relaxed text-ink shadow-sm">
                Hello! How can we help? Pick an option and we&apos;ll carry on in WhatsApp.
              </p>
            </div>
            <ul className="divide-y divide-line">
              {options.map((o) => (
                <li key={o.label}>
                  <a href={whatsappLink(o.text)} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 px-5 py-3.5 font-semibold text-ink transition-colors hover:bg-mist">
                    <span className="min-w-0">{o.label}</span>
                    <ChevronRight className="size-4 shrink-0 text-brand transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <p className="border-t border-line px-5 py-3 text-xs text-muted">Opens WhatsApp. For emergencies, go to the nearest hospital.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="whatsapp-panel"
        aria-label={open ? "Close WhatsApp chat" : "Chat with Shamza Care on WhatsApp"}
        className="grid size-14 place-items-center rounded-full bg-white text-brand-800 shadow-[0_10px_30px_-8px_rgb(11_37_69/0.45)] ring-1 ring-line transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X className="size-6" /> : <WhatsAppIcon className="size-8" />}
      </button>
    </aside>
  )
}
