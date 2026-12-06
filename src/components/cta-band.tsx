import { Phone } from "lucide-react"
import { ButtonLink } from "./button"
import { WhatsAppIcon } from "./icons"
import { Reveal } from "./reveal"
import { site, whatsappLink } from "@/content/site"

/** Closing call to action: a solid blue band with the message on the left and two ways to book. */
export function CtaBand({
  title = "Ready to book your visit?",
  text = "Book a consultation, send your prescription or ask a pharmacist on WhatsApp. Or just call us.",
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="cta-band relative isolate overflow-hidden bg-brand py-16 sm:py-20">
      {/* A soft ring from the logo, drawn large in the corner. */}
      <svg aria-hidden viewBox="0 0 200 200" className="absolute -right-16 -top-20 -z-10 size-96 text-white/10">
        <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="26" />
      </svg>
      <div className="container-page">
        <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg text-white/85">{text}</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href={whatsappLink("Hello Shamza Care, I'd like to book: ")} variant="light" icon={<WhatsAppIcon className="size-5" />}>WhatsApp us</ButtonLink>
            <ButtonLink href={site.phone.href} variant="outline-light" icon={<Phone className="size-4" aria-hidden />}>Call {site.phone.short}</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
