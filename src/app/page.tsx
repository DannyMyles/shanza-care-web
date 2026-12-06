import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Phone } from "lucide-react"
import { ButtonLink } from "@/components/button"
import { ContactTiles } from "@/components/contact-tiles"
import { CtaBand } from "@/components/cta-band"
import { IconBox, promiseIcon, WhatsAppIcon } from "@/components/icons"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { about, facts, faqs, photos, pillars, promises, servicesIn, site, steps, tips, whatsappLink } from "@/content/site"

const ticks = ["Consultations & lab tests", "Prescriptions filled", "Pay by M-Pesa or cash"]

import type { Metadata } from "next"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function HomePage() {
  return (
    <>
      {/* 1. Hero: a full-width photograph under a navy wash, as on the Quality Care site. */}
      <section className="band-navy relative isolate flex min-h-[min(88svh,52rem)] items-center overflow-hidden pb-28 pt-32 sm:pb-32 sm:pt-36">
        <Image src={photos.hero.src} alt="" fill priority sizes="100vw" className="-z-20 animate-kenburns object-cover object-[70%_30%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night/95 via-night/60 to-night/20" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night/85 via-night/40 to-transparent" />
        <div className="container-page">
          <div className="max-w-3xl">
            <p className="eyebrow animate-rise text-brand-soft">Healthcare · Pharmacy · Wellness</p>
            <h1 className="mt-6 animate-rise text-[2.4rem] leading-[1.08] text-white [animation-delay:150ms] sm:text-5xl lg:text-[4.2rem]">
              Your health, <span className="text-brand-soft">all in one place</span>.
            </h1>
            <p className="mt-7 max-w-xl animate-rise text-lg text-white/85 [animation-delay:300ms] sm:text-xl">
              See a clinician, get your tests done, collect your medicines and find what keeps your family well, at five Shamza Care branches near you.
            </p>
            <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:450ms] sm:flex-row">
              <ButtonLink href={site.phone.href} variant="light" icon={<Phone className="size-4" aria-hidden />}>Call {site.phone.short}</ButtonLink>
              <ButtonLink href="/services/" variant="outline-light" arrow={false}>Our services</ButtonLink>
            </div>
            <ul className="mt-9 flex animate-rise flex-wrap gap-x-7 gap-y-2 text-sm text-white/80 [animation-delay:550ms]">
              {ticks.map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="size-4 text-brand-soft" aria-hidden /> {t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Quick contact tiles over the hero's edge */}
      <ContactTiles />

      {/* 3. Three pillars */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="What we do" title={<>Healthcare, pharmacy and <span className="text-brand">wellness</span> under one roof</>} text="Most visits need more than one of these. At Shamza Care they're all in the same place, handled by the same team." />
          </Reveal>
          <ul className="mt-14 grid gap-6 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 0.1}>
                <Link href={`/services/#${p.id}`} className="group flex h-full flex-col overflow-hidden card transition-shadow duration-300 hover:shadow-lift">
                  <div className="relative isolate aspect-[4/3] overflow-hidden">
                    <Image src={photos[p.photo].src} alt={photos[p.photo].alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/75 via-night/10 to-transparent" />
                    <p className="absolute bottom-5 left-6 text-sm font-semibold uppercase tracking-[0.2em] text-white/90">{p.lead}</p>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="flex items-center justify-between gap-4 text-2xl">
                      {p.title}
                      <ArrowRight className="size-5 shrink-0 text-brand transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
                    </h3>
                    <p className="mt-3 text-muted">{p.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {servicesIn(p.id).map((s) => (
                        <li key={s.slug} className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800">{s.title}</li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Who we are */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <div className="container-page grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">Who we are</p>
              <h2 className="mt-5 text-[1.9rem] sm:text-4xl lg:text-[2.6rem]">{about.title}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              {about.body.map((p) => <p key={p.slice(0, 20)} className="mt-6 text-lg text-muted">{p}</p>)}
              <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-7">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      <span className="block text-xl font-bold tracking-tight text-brand sm:text-2xl">{f.value}</span>
                      <span className="mt-1 block text-sm text-muted">{f.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
                <ButtonLink href="/services/" variant="text">See all services</ButtonLink>
                <ButtonLink href="/branches/" variant="text">Find a branch</ButtonLink>
              </div>
            </Reveal>
          </div>
          <div className="relative pb-10 lg:col-span-6">
            <Reveal className="relative isolate ml-auto aspect-[4/5] w-[78%] overflow-hidden rounded-lg">
              <Image src={photos.smiling.src} alt={photos.smiling.alt} fill sizes="(min-width: 1024px) 38vw, 78vw" className="object-cover object-top" />
            </Reveal>
            <Reveal delay={0.2} className="absolute bottom-0 left-0 isolate aspect-square w-[46%] overflow-hidden rounded-lg border-[10px] border-white shadow-lift">
              <Image src={photos.shelves.src} alt={photos.shelves.alt} fill sizes="(min-width: 1024px) 22vw, 46vw" className="object-cover object-[60%_50%]" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. How it works */}
      <section className="band-navy py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading tone="light" eyebrow="Prescriptions made easy" title="Three steps to your medicines" text="No queueing twice. Send your prescription ahead and it's ready when you arrive." />
          </Reveal>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.1} className="rounded-lg bg-white/[0.07] p-7">
                <span className="grid size-12 place-items-center rounded-full bg-white text-lg font-bold text-ink">{i + 1}</span>
                <h3 className="mt-6 text-xl text-white">{s.title}</h3>
                <p className="mt-3 text-white/75">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Why Shamza */}
      <section className="py-20 sm:py-24">
        <div className="container-page grid items-start gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading eyebrow="Why Shamza" title={<>Safe medicines, <span className="text-brand">handled with care</span></>} text="Every pack is tracked from the moment it reaches our store to the moment it reaches you." />
            </Reveal>
            <Reveal delay={0.1} className="relative mt-10 aspect-[3/2] overflow-hidden rounded-lg">
              <Image src={photos.capsules.src} alt={photos.capsules.alt} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
            </Reveal>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {promises.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="card p-7">
                <IconBox icon={promiseIcon(i)} />
                <h3 className="mt-5 text-xl">{p.title}</h3>
                <p className="mt-2 text-muted">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Health tips */}
      <section className="border-t border-line bg-paper py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Health corner" title={<>Good habits with <span className="text-brand">medicines</span></>} text="Simple advice our pharmacists give every day." />
            <ButtonLink href="/health-tips/" variant="outline" className="mt-8">More health tips</ButtonLink>
          </Reveal>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tips.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 0.08} className="card p-7">
                <span className="text-sm font-bold text-gold">Tip {String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg">{t.title}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{t.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Branches */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <Reveal className="grid gap-10 card p-8 sm:p-12 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Branches" title={<>Five branches, one <span className="text-brand">standard</span> of care</>} text="Every branch is stocked from our central store, so a medicine that's out at one can be sent from another. Tell us your area and we'll point you to the nearest one." />
            </div>
            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-stretch">
              <ButtonLink href={whatsappLink("Hello Shamza Care, which branch is nearest to me? I'm in: ")} icon={<WhatsAppIcon className="size-5" />}>Find my nearest branch</ButtonLink>
              <ButtonLink href="/branches/" variant="outline">About our branches</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Questions */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title="You asked, we answered" />
            <ButtonLink href="/faq/" variant="outline" className="mt-8">All questions</ButtonLink>
          </Reveal>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {faqs.slice(0, 4).map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Call to action */}
      <CtaBand />
    </>
  )
}
