import { ArrowRight, Mail, Phone } from "lucide-react"
import { site, whatsappLink } from "@/content/site"
import { WhatsAppIcon } from "./icons"

/** One white panel over the hero's bottom edge with the three quickest ways to reach Shamza. */
export function ContactTiles() {
  const tiles = [
    { icon: <Phone className="size-5" strokeWidth={1.75} aria-hidden />, label: "Call us", value: site.phone.display, action: "Call now", href: site.phone.href },
    { icon: <WhatsAppIcon className="size-5" />, label: "WhatsApp", value: "Send a prescription or question", action: "Chat now", href: whatsappLink("Hello Shamza Care, "), external: true },
    { icon: <Mail className="size-5" strokeWidth={1.75} aria-hidden />, label: "Email us", value: site.email, action: "Write to us", href: `mailto:${site.email}` },
  ]
  return (
    <div className="container-page relative z-10 -mt-14 sm:-mt-16">
      <ul className="grid animate-rise divide-y divide-line rounded-lg bg-white shadow-lift [animation-delay:500ms] md:grid-cols-3 md:divide-x md:divide-y-0">
        {tiles.map((t) => (
          <li key={t.label}>
            <a
              href={t.href}
              {...(t.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex h-full items-center gap-4 px-6 py-5 transition-colors duration-300 first:rounded-t-lg hover:bg-brand-100/50 sm:px-7 sm:py-6"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800 transition-colors duration-300 group-hover:bg-brand-200">{t.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-brand-600">{t.label}</span>
                <span className="mt-0.5 block font-semibold text-ink [overflow-wrap:anywhere]">{t.value}</span>
                <span className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted transition-colors group-hover:text-brand-800">
                  {t.action} <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
