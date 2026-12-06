import type { Metadata } from "next"
import Link from "next/link"
import { Phone } from "lucide-react"
import { ButtonLink } from "@/components/button"
import { WhatsAppIcon } from "@/components/icons"
import { FaqTabs } from "@/components/faq-tabs"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { photos, site, whatsappLink } from "@/content/site"

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about Shamza Care: payment, prescriptions on WhatsApp, consultations, stock and privacy.",
  alternates: { canonical: "/faq/" },
}

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Questions"
        title={<>Frequently asked <span className="text-brand-soft">questions</span>.</>}
        text="The things people ask us most. Can't find yours? Ask us on WhatsApp."
        image={photos.capsules.src}
        crumbs={[{ label: "Home", href: "/" }, { label: "Questions" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FaqTabs />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <Reveal className="rounded-lg bg-paper p-8 lg:sticky lg:top-28">
              <p className="eyebrow">Still have a question?</p>
              <h2 className="mt-3 text-2xl">Ask a pharmacist</h2>
              <p className="mt-3 text-muted">Send us your question on WhatsApp or call us. We&apos;ll answer as soon as we can during opening hours.</p>
              <div className="mt-7 flex flex-col gap-3">
                <ButtonLink href={whatsappLink("Hello Shamza Care, I have a question: ")} icon={<WhatsAppIcon className="size-5" />}>WhatsApp us</ButtonLink>
                <ButtonLink href={site.phone.href} variant="outline" icon={<Phone className="size-4" aria-hidden />}>Call {site.phone.short}</ButtonLink>
              </div>
              <p className="mt-7 border-t border-line pt-6 text-sm text-muted">
                Looking for advice on using medicines? Read our <Link href="/health-tips/" className="font-semibold text-brand-800 underline underline-offset-4 hover:text-ink">health tips</Link>.
              </p>
            </Reveal>
          </aside>
        </div>
      </section>

    </>
  )
}
