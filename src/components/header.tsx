"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react"
import { Logo } from "./logo"
import { cn } from "./cn"
import { IconBox, serviceIcon, WhatsAppIcon } from "./icons"
import { bookVisit, nav, pillars, servicesIn, site, whatsappLink } from "@/content/site"

/** Every page opens on a dark band, so the header starts transparent with light text. */
const HERO_PAGES = [/^\/$/, /^\/about-us\/$/, /^\/services\/$/, /^\/health-tips\/$/, /^\/branches\/$/, /^\/faq\/$/, /^\/contact-us\/$/, /^\/privacy-policy\/$/, /^\/terms-of-use\/$/, /^\/cookie-policy\/$/]

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [services, setServices] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const overHero = HERO_PAGES.some((re) => re.test(pathname))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close menus after navigating.
  useEffect(() => {
    setOpen(false)
    setServices(false)
  }, [pathname])

  // The Services dropdown closes on Escape or a click elsewhere.
  useEffect(() => {
    if (!services) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServices(false)
    const onClick = (e: MouseEvent) => servicesRef.current && !servicesRef.current.contains(e.target as Node) && setServices(false)
    window.addEventListener("keydown", onKey)
    window.addEventListener("mousedown", onClick)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("mousedown", onClick)
    }
  }, [services])

  useEffect(() => {
    if (!open) return
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.documentElement.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  const solid = (scrolled || !overHero || services) && !open
  const light = !solid && !open
  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href))
  const linkCls = (href: string) =>
    cn(
      "relative py-2 text-[0.76rem] font-semibold uppercase tracking-[0.2em] transition-colors",
      light ? "text-white/85 hover:text-white" : "text-slate hover:text-ink",
      "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500",
      isActive(href) ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
    )

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
        solid ? "bg-mist/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className={cn("container-page relative flex items-center justify-between gap-6 transition-[height] duration-500", solid ? "h-18" : "h-22")}>
        <Logo tone={light ? "light" : "dark"} className="relative z-10 shrink-0" />

        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-7 lg:flex xl:absolute xl:left-1/2 xl:flex-none xl:-translate-x-1/2 xl:gap-10">
          {nav.map((item) =>
            item.href === "/services/" ? (
              <div key={item.href} ref={servicesRef} className="relative" onMouseEnter={() => setServices(true)} onMouseLeave={() => setServices(false)}>
                <button type="button" aria-expanded={services} aria-controls="services-menu" onClick={() => setServices((v) => !v)} className={cn(linkCls(item.href), "inline-flex items-center gap-1.5")}>
                  {item.label}
                  <ChevronDown className={cn("size-3.5 transition-transform duration-300", services && "rotate-180")} aria-hidden />
                </button>
                <AnimatePresence>
                  {services && (
                    <motion.div
                      id="services-menu"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute left-1/2 top-full w-[46rem] -translate-x-1/2 pt-4"
                    >
                      <div className="grid grid-cols-3 gap-2 rounded-lg bg-white p-3 shadow-lift">
                        {pillars.map((p) => (
                          <div key={p.id} className="rounded-lg p-3">
                            <Link href={`/services/#${p.id}`} className="group flex items-center justify-between text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-brand-600">
                              {p.title}
                              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                            </Link>
                            <ul className="mt-3 space-y-1">
                              {servicesIn(p.id).map((s) => (
                                <li key={s.slug}>
                                  <Link href={`/services/#${s.slug}`} className="flex items-center gap-3 rounded-lg p-2 text-sm font-semibold text-ink transition-colors hover:bg-brand-100/60">
                                    <IconBox icon={serviceIcon(s.icon)} className="size-9 [&_svg]:size-4" />
                                    {s.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={linkCls(item.href)}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={whatsappLink(bookVisit.text)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex h-11 items-center gap-2 px-5 text-[0.74rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300",
              light ? "bg-white text-ink hover:bg-brand-100" : "bg-brand-100 text-brand-800 hover:bg-brand-200",
            )}
          >
            {bookVisit.label}
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={cn("relative z-10 -mr-2 grid size-12 place-items-center lg:hidden", light ? "text-white" : "text-ink")}
        >
          {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 flex flex-col overflow-y-auto overscroll-contain bg-mist px-4 pb-8 pt-24 sm:px-8 lg:hidden [@media(max-height:500px)]:pt-20"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-line"
                >
                  <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="block py-3.5 text-[1.75rem] font-semibold leading-tight text-ink aria-[current=page]:text-brand-600 sm:text-3xl [@media(max-height:500px)]:py-2 [@media(max-height:500px)]:text-xl">
                    {item.label}
                  </Link>
                  {item.href === "/services/" && (
                    <div className="-mt-1 flex flex-wrap gap-2 pb-4 [@media(max-height:500px)]:pb-2">
                      {pillars.map((p) => (
                        <Link key={p.id} href={`/services/#${p.id}`} className="bg-brand-100 px-3 py-1.5 text-sm font-semibold text-brand-800">{p.title}</Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto grid gap-3 pt-8 [@media(max-height:500px)]:grid-cols-2 [@media(max-height:500px)]:pt-5">
              <a href={whatsappLink(bookVisit.text)} target="_blank" rel="noopener noreferrer" className="flex min-h-13 items-center justify-center gap-2.5 bg-brand-100 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-brand-800">
                <WhatsAppIcon className="size-5" /> {bookVisit.label}
              </a>
              <a href={site.phone.href} className="flex min-h-13 items-center justify-center gap-2.5 border border-ink/25 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-ink">
                <Phone className="size-4" aria-hidden /> {site.phone.display}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
