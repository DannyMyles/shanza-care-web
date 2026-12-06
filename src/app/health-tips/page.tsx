import type { Metadata } from "next"
import Link from "next/link"
import { Activity, ArrowRight, Baby, HeartPulse, Pill, Thermometer, TriangleAlert, type LucideIcon } from "lucide-react"
import { ButtonLink } from "@/components/button"
import { CtaBand } from "@/components/cta-band"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { healthTopics, photos } from "@/content/site"

export const metadata: Metadata = {
  title: "Health Tips",
  description: "Everyday advice from Shamza Care pharmacists: using medicines safely, children's medicines, blood pressure and diabetes, malaria and diarrhoea, pregnancy.",
  alternates: { canonical: "/health-tips/" },
}

/** Each topic's icon, and the service it leads on to. */
const related: Record<string, { icon: LucideIcon; slug: string; label: string }> = {
  "using-medicines": { icon: Pill, slug: "pharmacist-advice", label: "Talk to a pharmacist" },
  children: { icon: Baby, slug: "mother-and-baby", label: "Mother & baby care" },
  "long-term": { icon: Activity, slug: "check-ups", label: "Check-ups & long-term care" },
  "common-illness": { icon: Thermometer, slug: "lab-tests", label: "Laboratory tests" },
  pregnancy: { icon: HeartPulse, slug: "mother-and-baby", label: "Mother & baby care" },
}

const dangerSigns = [
  "Difficulty breathing, or chest pain",
  "A fit, fainting or sudden confusion",
  "A baby who won't feed, or is very sleepy or floppy",
  "Signs of severe dehydration: unable to drink, very little urine",
  "Bleeding or severe pain in pregnancy",
  "A very high fever that won't come down",
]

export default function HealthTipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Health Tips"
        title={<>Good health starts with <span className="text-brand-soft">small habits</span>.</>}
        text="Everyday advice our pharmacists give at the counter. It doesn't replace a consultation: if you're unwell or unsure, talk to us."
        image={photos.scrubs.src}
        crumbs={[{ label: "Home", href: "/" }, { label: "Health Tips" }]}
      >
        <nav aria-label="Topics" className="flex flex-wrap gap-2">
          {healthTopics.map((t) => (
            <a key={t.id} href={`#${t.id}`} className="border border-white/40 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-ink">{t.title}</a>
          ))}
        </nav>
      </PageHero>

      {healthTopics.map((topic, n) => {
        const more = related[topic.id]
        const Icon = more.icon
        return (
          <section key={topic.id} id={topic.id} className={n % 2 ? "scroll-mt-20 border-y border-line bg-white py-16 sm:py-20" : "scroll-mt-20 py-16 sm:py-20"}>
            <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
              <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <span className="grid size-12 place-items-center rounded-full bg-brand-100 text-brand-800"><Icon className="size-5" strokeWidth={1.75} aria-hidden /></span>
                  <p className="eyebrow mt-6">Topic {String(n + 1).padStart(2, "0")}</p>
                  <h2 className="mt-3 text-3xl">{topic.title}</h2>
                  <p className="mt-4 text-lg text-muted">{topic.intro}</p>
                  <Link href={`/services/#${more.slug}`} className="group mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-800 hover:text-ink">
                    {more.label} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </div>
              </Reveal>
              <ol className="divide-y divide-line border-y border-line lg:col-span-8">
                {topic.tips.map((t, i) => (
                  <Reveal as="li" key={t.title} delay={i * 0.05} className="grid gap-3 py-7 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
                    <span className="text-2xl font-bold tracking-tight text-brand/40">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-xl">{t.title}</h3>
                      <p className="mt-2 text-lg text-slate">{t.text}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>
        )
      })}

      {/* Danger signs: widely accepted reasons to get care at once, not a Shamza claim. */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <Reveal className="grid gap-8 rounded-lg bg-gold/15 p-8 sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <span className="grid size-12 place-items-center rounded-full bg-white text-[#7a5300]"><TriangleAlert className="size-5" strokeWidth={1.75} aria-hidden /></span>
              <h2 className="mt-5 text-2xl sm:text-3xl">When to get help straight away</h2>
              <p className="mt-3 text-[#5c3f00]">Don&apos;t wait, and don&apos;t treat these at home. Go to the nearest hospital.</p>
            </div>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:col-span-8 lg:self-center">
              {dangerSigns.map((d) => (
                <li key={d} className="flex items-start gap-3 text-ink">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#b07800]" /> {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="container-page">
          <Reveal className="flex flex-col gap-6 card p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl">Have a question about Shamza Care?</h2>
              <p className="mt-2 text-muted">Payment, prescriptions on WhatsApp, appointments and privacy.</p>
            </div>
            <ButtonLink href="/faq/" variant="outline" className="shrink-0">Read the FAQ</ButtonLink>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Not sure what's right for you?" text="Ask a pharmacist on WhatsApp, or book a consultation with one of our clinicians." />
    </>
  )
}
