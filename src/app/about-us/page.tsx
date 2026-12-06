import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, HeartPulse, MapPin, Smartphone, Warehouse } from "lucide-react"
import { ButtonLink } from "@/components/button"
import { CtaBand } from "@/components/cta-band"
import { IconBox, promiseIcon } from "@/components/icons"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { about, facts, photos, pillars, promises, servicesIn } from "@/content/site"

export const metadata: Metadata = {
  title: "About Us",
  description: "Who we are: Shamza Care brings healthcare, pharmacy and wellness together across five branches supplied from one central store.",
  alternates: { canonical: "/about-us/" },
}

const factIcons = [MapPin, Warehouse, Smartphone, HeartPulse]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Shamza Care"
        title={<>More than a clinic. More than a <span className="text-brand-soft">chemist</span>.</>}
        text="Healthcare, pharmacy and wellness under one name, so getting well takes one visit, not three."
        image={photos.clinic.src}
        focus="50% 12%"
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* Who we are */}
      <section className="py-20 sm:py-24">
        <div className="container-page grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">Who we are</p>
              <h2 className="mt-5 text-[1.9rem] sm:text-4xl lg:text-[2.6rem]">One name for your <span className="text-brand">family&apos;s health</span></h2>
              {about.body.map((p) => <p key={p.slice(0, 20)} className="mt-6 text-lg text-muted">{p}</p>)}
              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
                <ButtonLink href="/services/" variant="text">See our services</ButtonLink>
                <ButtonLink href="/branches/" variant="text">Our branches</ButtonLink>
              </div>
            </Reveal>
          </div>
          {/* A portrait with the key facts on a white card over its lower edge. */}
          <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8">
            <div className="relative">
              <div className="relative isolate aspect-[4/5] overflow-hidden rounded-lg sm:aspect-[5/6]">
                <Image src={photos.smiling.src} alt={photos.smiling.alt} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover object-[50%_15%]" />
              </div>
              {/* The facts sit over the photo's lower edge only, below the face. */}
              <dl className="relative mx-4 -mt-20 grid gap-x-4 gap-y-4 sm:grid-cols-2 sm:gap-y-5 rounded-lg bg-white p-5 shadow-lift sm:mx-8 sm:p-6">
                {facts.map((f, i) => {
                  const Icon = factIcons[i]
                  return (
                    <div key={f.value} className="flex items-start gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800"><Icon className="size-4" strokeWidth={1.75} aria-hidden /></span>
                      <div className="min-w-0">
                        <dt className="text-[0.95rem] font-semibold leading-tight text-ink">{f.value}</dt>
                        <dd className="mt-1 text-[0.8rem] leading-snug text-muted">{f.label}</dd>
                      </div>
                    </div>
                  )
                })}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Three pillars */}
      <section className="border-y border-line bg-white py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="What we do" title={<>Three kinds of care, <span className="text-brand">one team</span></>} />
          </Reveal>
          <ul className="mt-14 grid gap-6 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 0.1}>
                <Link href={`/services/#${p.id}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                    <Image src={photos[p.photo].src} alt={photos[p.photo].alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105" />
                  </div>
                  <h3 className="mt-6 flex items-center justify-between gap-4 text-2xl">
                    {p.title}
                    <ArrowRight className="size-5 shrink-0 text-brand transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
                  </h3>
                  <p className="mt-2 text-muted">{p.text}</p>
                  <p className="mt-3 text-sm text-slate">{servicesIn(p.id).map((s) => s.title).join(" · ")}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* How we keep medicines safe */}
      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Our standard" title={<>How we keep your medicines <span className="text-brand">safe</span></>} text="One system runs every branch and the central store, so the same checks happen everywhere, every time." />
            <div className="relative mt-10 aspect-[3/2] overflow-hidden rounded-lg">
              <Image src={photos.shelves.src} alt={photos.shelves.alt} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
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

      <CtaBand title="Come and see us" text="Book a consultation, send your prescription or ask a pharmacist on WhatsApp. Or just call us." />
    </>
  )
}
