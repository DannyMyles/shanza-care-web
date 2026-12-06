import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage } from "@/components/legal-page"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Shamza Care's website does not use advertising, analytics or tracking cookies. Here is what that means for you.",
  alternates: { canonical: "/cookie-policy/" },
}

/**
 * Accurate for the site as built: it sets no cookies and no analytics; the only thing kept in the browser
 * is the cookie notice's "seen" note in localStorage. Update this page, and add a consent banner, before
 * adding analytics or any embed.
 */
export default function CookiePage() {
  return (
    <LegalPage
      title="Cookie Policy"
      updated="6 December 2026"
      intro={<p>Cookies are small files a website saves in your browser. This page explains how the Shamza Care website uses them. In short: it doesn&apos;t.</p>}
      sections={[
        {
          id: "our-cookies",
          title: "Cookies we use",
          body: (
            <>
              <p>This website does not set any cookies.</p>
              <ul>
                <li>No advertising cookies.</li>
                <li>No analytics or visitor-tracking cookies.</li>
                <li>No social media trackers or embedded content that sets its own cookies.</li>
              </ul>
              <p>Because of this, there is nothing to accept. On your first visit a short notice tells you so. When you close it, your browser keeps a small note (in its local storage, not a cookie) so the notice doesn&apos;t appear again. The note holds nothing about you and never leaves your device.</p>
            </>
          ),
        },
        {
          id: "other-services",
          title: "When you leave our website",
          body: <p>Links to WhatsApp, your email app or other websites take you to services run by other companies. They may use cookies under their own policies, which you can read on their sites.</p>,
        },
        {
          id: "manage",
          title: "Managing cookies",
          body: <p>You can see and delete cookies, or block them, in your browser&apos;s settings. Blocking cookies will not affect how this website works.</p>,
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: (
            <p>
              If we ever start using cookies, we will update this page and ask for your consent first where the law requires it. Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>. See also our <Link href="/privacy-policy/">Privacy Policy</Link>.
            </p>
          ),
        },
      ]}
    />
  )
}
