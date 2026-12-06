import type { Metadata } from "next"
import Link from "next/link"
import { ContactForm } from "@/components/contact-form"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { photos, site, whatsappLink } from "@/content/site"

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call or WhatsApp Shamza Care on ${site.phone.display}, or email ${site.email}.`,
  alternates: { canonical: "/contact-us/" },
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>We&rsquo;re here to <span className="text-brand-soft">help</span>.</>}
        text="Book a consultation, check a medicine or ask a question. Call, WhatsApp or email, or send a photo of your prescription and we'll tell you when it's ready."
        image={photos.stethoscope.src}
        focus="50% 25%"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <dl className="space-y-10">
              <div>
                <dt className="eyebrow">Call us</dt>
                <dd className="mt-2"><a href={site.phone.href} className="text-2xl font-semibold tracking-tight text-ink hover:text-brand-600">{site.phone.display}</a></dd>
              </div>
              <div>
                <dt className="eyebrow">WhatsApp</dt>
                <dd className="mt-2"><a href={whatsappLink("Hello Shamza Care, ")} target="_blank" rel="noopener noreferrer" className="text-2xl font-semibold tracking-tight text-ink hover:text-brand-600">{site.phone.display}</a></dd>
              </div>
              <div>
                <dt className="eyebrow">Email us</dt>
                <dd className="mt-2"><a href={`mailto:${site.email}`} className="text-lg text-ink [overflow-wrap:anywhere] hover:text-brand-600">{site.email}</a></dd>
              </div>
            </dl>
            <div className="mt-12 space-y-4 border-t border-line pt-8 text-muted">
              <p>
                Looking for a branch? <Link href="/branches/" className="font-semibold text-brand-800 underline underline-offset-4 hover:text-ink">See our branches</Link>.
              </p>
              <p>
                Quick answers on payment, prescriptions and privacy are on our <Link href="/faq/" className="font-semibold text-brand-800 underline underline-offset-4 hover:text-ink">questions page</Link>.
              </p>
              <p className="rounded-lg bg-gold/15 p-4 text-sm text-[#5c3f00]">
                <strong className="font-semibold">In an emergency</strong>, don&apos;t wait for a reply: go straight to the nearest hospital.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} id="message" className="scroll-mt-24 lg:col-span-7 lg:col-start-6">
            <p className="eyebrow">Send a message</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">How can we help?</h2>
            <div className="mt-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
