import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage } from "@/components/legal-page"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using the Shamza Care website, including how to use its health information safely.",
  alternates: { canonical: "/terms-of-use/" },
}

/** Written for the client's review: Shamza should confirm it with its own adviser before launch. */
export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="6 December 2026"
      intro={<p>By using this website you agree to these terms. Please read them, especially the part on health information.</p>}
      sections={[
        {
          id: "health-information",
          title: "Health information is not a diagnosis",
          body: (
            <>
              <p>The health tips and answers on this website are general information. They do not replace a consultation with a clinician or advice from a pharmacist about your own situation.</p>
              <p><strong>In an emergency, go straight to the nearest hospital.</strong> Do not wait for a reply to a message.</p>
            </>
          ),
        },
        {
          id: "medicines",
          title: "Medicines and prescriptions",
          body: (
            <ul>
              <li>Prescription-only medicines are given only against a valid prescription, as Kenyan law requires. Bring the original prescription when you collect.</li>
              <li>A photo of a prescription sent on WhatsApp helps us prepare your medicines; it does not replace the original.</li>
              <li>Whether a medicine is in stock, and its price, are confirmed when you contact us or visit a branch.</li>
            </ul>
          ),
        },
        {
          id: "services",
          title: "Our services",
          body: <p>Not every service is offered at every branch. Please call or WhatsApp us on <a href={site.phone.href}>{site.phone.display}</a> to check before you travel.</p>,
        },
        {
          id: "content",
          title: "Website content",
          body: (
            <>
              <p>We try to keep this website accurate and up to date, but it may sometimes contain errors or be unavailable. Photographs show healthcare settings in general and are not of our own staff or branches.</p>
              <p>The Shamza Care name, logo and the text on this website belong to Shamza Care and may not be copied for commercial use without our permission.</p>
            </>
          ),
        },
        {
          id: "other-sites",
          title: "Links to other services",
          body: <p>Some links open WhatsApp, your email app or other websites. Those services are run by other companies and have their own terms.</p>,
        },
        {
          id: "privacy",
          title: "Privacy",
          body: <p>How we handle your personal information is explained in our <Link href="/privacy-policy/">Privacy Policy</Link>.</p>,
        },
        {
          id: "law",
          title: "Governing law",
          body: <p>These terms are governed by the laws of Kenya. Questions about them can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>,
        },
      ]}
    />
  )
}
