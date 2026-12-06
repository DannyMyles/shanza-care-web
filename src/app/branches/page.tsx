import type { Metadata } from "next"
import { Check, MessageCircle, Phone, Warehouse } from "lucide-react"
import { BranchCard } from "@/components/branch-card"
import { ButtonLink } from "@/components/button"
import { CtaBand } from "@/components/cta-band"
import { WhatsAppIcon } from "@/components/icons"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { branches, branchOffer, photos, site, whatsappLink } from "@/content/site"

export const metadata: Metadata = {
  title: "Branches",
  description: `Shamza Care has five branches for healthcare, pharmacy and wellness, all supplied from one central store. Call or WhatsApp ${site.phone.display} for the branch nearest you.`,
  alternates: { canonical: "/branches/" },
}

export default function BranchesPage() {
  return (
    <>
      <PageHero
        eyebrow="Branches"
        title={<>Five branches, one <span className="text-brand-soft">standard</span> of care.</>}
        text="Every branch is stocked from our central store, so a medicine that's out at one can be sent from another."
        image={photos.hero.src}
        focus="70% 30%"
        crumbs={[{ label: "Home", href: "/" }, { label: "Branches" }]}
      />

      {branches.length > 0 && (
        <section className="pt-20 sm:pt-24">
          <div className="container-page">
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {branches.map((b, i) => (
                <Reveal as="li" key={b.name} delay={(i % 3) * 0.08}>
                  <BranchCard branch={b} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow={branches.length ? "Not sure which branch?" : "Find your nearest branch"}
              title={<>Tell us where you are, we&apos;ll <span className="text-brand">point the way</span></>}
              text="Call or WhatsApp us with your area and we'll tell you which branch is nearest, when it's open and whether it has what you need."
            />
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappLink("Hello Shamza Care, which branch is nearest to me? I'm in: ")} icon={<WhatsAppIcon className="size-5" />}>Ask on WhatsApp</ButtonLink>
              <ButtonLink href={site.phone.href} variant="outline" icon={<Phone className="size-4" aria-hidden />}>Call {site.phone.short}</ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="card p-8 lg:col-span-5 lg:col-start-8">
            <h2 className="text-xl">At every branch</h2>
            <ul className="mt-5 space-y-3">
              {branchOffer.map((o) => (
                <li key={o} className="flex items-start gap-3 text-slate">
                  <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden /> {o}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-3 border-t border-line pt-6 text-sm text-muted">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              Ask us which branches offer consultations and lab tests.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-16 sm:py-20">
        <div className="container-page">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-brand-800 ring-1 ring-line"><Warehouse className="size-5" strokeWidth={1.75} aria-hidden /></span>
            <div className="max-w-2xl">
              <h2 className="text-2xl">Our central store</h2>
              <p className="mt-3 text-muted">
                Every medicine reaches our branches through one central store, where it is recorded by batch and expiry date before it goes out. The store supplies the branches only and is not open to walk-in customers.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Not sure which branch has your medicine?" text="Ask us on WhatsApp. We can check stock at every branch and have it sent to the one nearest you." />
    </>
  )
}
