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
 * is the cookie banner's answer in localStorage. Anything added later that sets cookies must be listed
 * here and load only after "Accept" (see useConsent in lib/consent.ts).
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
              <p>Your browser keeps one small note: your answer to our cookie banner, saved in its local storage (not a cookie) so we don&apos;t ask again. It holds nothing about you and never leaves your device.</p>
            </>
          ),
        },
        {
          id: "your-choice",
          title: "Your choice",
          body: (
            <>
              <p>On your first visit we ask whether you accept optional cookies:</p>
              <ul>
                <li><strong>Accept</strong>: if we add optional features that set cookies, such as a map, they load by themselves.</li>
                <li><strong>Reject</strong>: only what the website needs to work. Optional features stay off.</li>
              </ul>
              <p>Today the website has no optional features, so both choices work the same way. You can change your answer at any time with <strong>Cookie settings</strong> at the bottom of every page.</p>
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
              If we add anything that sets cookies, we will list it on this page, and it will load only for visitors who accepted. Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>. See also our <Link href="/privacy-policy/">Privacy Policy</Link>.
            </p>
          ),
        },
      ]}
    />
  )
}
