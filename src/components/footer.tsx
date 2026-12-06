import Link from "next/link"
import { Mail, Phone } from "lucide-react"
import { Logo } from "./logo"
import { WhatsAppIcon } from "./icons"
import { CookieSettingsLink } from "./cookie-banner"
import { nav, pillars, site, whatsappLink } from "@/content/site"

const explore = [{ label: "Home", href: "/" }, ...nav.slice(0, 2), { label: "Branches", href: "/branches/" }, nav[2], { label: "FAQ", href: "/faq/" }, nav[3]]
const legal = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Use", href: "/terms-of-use/" },
  { label: "Cookie Policy", href: "/cookie-policy/" },
]

/**
 * Dark navy footer: the logo and what Shamza does, the pages, the services, every way to get in touch,
 * and the legal links. No social media links until the client gives us its accounts.
 */
export function Footer() {
  return (
    <footer className="mt-24 bg-night text-white/75">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 sm:py-20 lg:grid-cols-12 lg:gap-10">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-xl font-semibold leading-snug text-white">{site.purpose}</p>
          <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-white/65">
            Consultations, lab tests, prescriptions, everyday medicines and wellness care across five branches, all supplied from our own central store.
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="eyebrow text-brand-soft">Explore</h2>
          <ul className="mt-5 space-y-2.5">
            {explore.map((i) => (
              <li key={i.href}><Link href={i.href} className="transition-colors hover:text-white">{i.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h2 className="eyebrow text-brand-soft">Services</h2>
          <ul className="mt-5 space-y-2.5">
            {pillars.map((p) => (
              <li key={p.id}><Link href={`/services/#${p.id}`} className="transition-colors hover:text-white">{p.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <h2 className="eyebrow text-brand-soft">Get in touch</h2>
          <ul className="mt-5 space-y-3">
            <li><a href={site.phone.href} className="flex items-center gap-3 transition-colors hover:text-white"><Phone className="size-4 shrink-0 text-brand-soft" aria-hidden /> {site.phone.display}</a></li>
            <li><a href={whatsappLink("Hello Shamza Care, ")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-white"><WhatsAppIcon className="size-4 shrink-0 text-brand-soft" /> WhatsApp {site.phone.short}</a></li>
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-white [overflow-wrap:anywhere]"><Mail className="size-4 shrink-0 text-brand-soft" aria-hidden /> {site.email}</a></li>
          </ul>
          <p className="mt-6 text-sm text-white/55">In an emergency, go straight to the nearest hospital.</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 pb-24 pt-7 text-sm text-white/55 md:flex-row md:items-center md:justify-between md:pb-7 md:pr-24">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition-colors hover:text-white">{l.label}</Link></li>
            ))}
            <li><CookieSettingsLink className="transition-colors hover:text-white" /></li>
            <li>Website by NexaGen Solutions</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
