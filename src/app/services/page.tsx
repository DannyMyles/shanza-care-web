import type { Metadata } from "next"
import Image from "next/image"
import { Check } from "lucide-react"
import { CtaBand } from "@/components/cta-band"
import { ButtonLink } from "@/components/button"
import { IconBox, serviceIcon, WhatsAppIcon } from "@/components/icons"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { photos, pillars, servicesIn, whatsappLink, type Pillar } from "@/content/site"

/** Each pillar ends with the next step for it, opened on WhatsApp. */
const pillarCta: Record<Pillar, string> = { healthcare: "Book a consultation", pharmacy: "Send a prescription", wellness: "Ask a pharmacist" }
const pillarAsk: Record<Pillar, string> = {
  healthcare: "Hello Shamza Care, I'd like to book a consultation. My preferred branch and time: ",
  pharmacy: "Hello Shamza Care, I'd like to send my prescription. I'll collect from: ",
  wellness: "Hello Shamza Care, I have a question about: ",
}

export const metadata: Metadata = {
  title: "Services",
  description: "Healthcare, pharmacy and wellness at Shamza Care: doctor consultations, lab tests, check-ups, prescriptions, everyday medicines, pharmacist advice, vitamins, mother and baby care and more.",
  alternates: { canonical: "/services/" },
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Healthcare, pharmacy and <span className="text-brand-soft">wellness</span>.</>}
        text="From a consultation and a lab test to the medicines you take every month and the products that keep you well."
        image={photos.shelves.src}
        focus="60% 40%"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      >
        <nav aria-label="Jump to" className="flex flex-wrap gap-2">
          {pillars.map((p) => (
            <a key={p.id} href={`#${p.id}`} className="border border-white/40 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-ink">{p.title}</a>
          ))}
        </nav>
      </PageHero>

      {pillars.map((p, n) => (
        <section key={p.id} id={p.id} className={n % 2 ? "scroll-mt-20 border-y border-line bg-white py-20 sm:py-24" : "scroll-mt-20 py-20 sm:py-24"}>
          <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow">{String(n + 1).padStart(2, "0")} · {p.lead}</p>
              <h2 className="mt-4 text-3xl sm:text-4xl">{p.title}</h2>
              <p className="mt-5 text-lg text-muted">{p.text}</p>
              <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-lg">
                <Image src={photos[p.photo].src} alt={photos[p.photo].alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
              </div>
              <ButtonLink href={whatsappLink(pillarAsk[p.id])} icon={<WhatsAppIcon className="size-5" />} className="mt-8 w-full sm:w-auto">{pillarCta[p.id]}</ButtonLink>
            </Reveal>
            <ul className="divide-y divide-line border-y border-line lg:col-span-8">
              {servicesIn(p.id).map((s, i) => (
                <Reveal as="li" key={s.slug} delay={0.05 * i} id={s.slug} className="scroll-mt-28 grid gap-5 py-9 sm:grid-cols-[3rem_1fr] sm:gap-6">
                  <IconBox icon={serviceIcon(s.icon)} />
                  <div>
                    <h3 className="text-2xl">{s.title}</h3>
                    <p className="mt-3 text-lg text-slate">{s.summary}</p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {s.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-muted">
                          <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden /> {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <CtaBand />
    </>
  )
}
