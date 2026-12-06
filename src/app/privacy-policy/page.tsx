import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage } from "@/components/legal-page"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Shamza Care handles the personal and health information you share with us, under the Kenya Data Protection Act, 2019.",
  alternates: { canonical: "/privacy-policy/" },
}

const Email = () => <a href={`mailto:${site.email}`}>{site.email}</a>

/** Written for the client's review: Shamza should confirm it with its own adviser before launch. */
export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="6 December 2026"
      intro={
        <p>
          Shamza Care (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains what personal information reaches us through this website, how we use it and the rights you have under the Kenya Data Protection Act, 2019.
        </p>
      }
      sections={[
        {
          id: "who-we-are",
          title: "Who we are",
          body: (
            <>
              <p>Shamza Care provides healthcare, pharmacy and wellness services in Kenya. For anything about your personal information, contact us:</p>
              <ul>
                <li>Email: <Email /></li>
                <li>Phone or WhatsApp: <a href={site.phone.href}>{site.phone.display}</a></li>
              </ul>
            </>
          ),
        },
        {
          id: "what-we-collect",
          title: "What we collect",
          body: (
            <>
              <p>This website does not store the details you type into it. The message form on our contact page writes a WhatsApp message for you; nothing is sent until you press send in WhatsApp, and it then reaches us as an ordinary WhatsApp message.</p>
              <p>When you call, WhatsApp or email us, we receive what you choose to share, such as:</p>
              <ul>
                <li>your name and phone number;</li>
                <li>your question or request;</li>
                <li>a photo of a prescription, or details about your health that you send so we can help you.</li>
              </ul>
              <p>Like most websites, our hosting provider may record basic technical information (such as your IP address, browser type and the pages requested) to keep the site secure and working.</p>
            </>
          ),
        },
        {
          id: "health-information",
          title: "Your health information",
          body: (
            <>
              <p>Information about your health is sensitive personal data. We use it only to give you care, prepare your medicines and answer your questions, and it is seen only by the staff involved in your care.</p>
              <p>Please don&apos;t send more than we need. If you would rather not share health details over WhatsApp or email, call us or visit a branch.</p>
            </>
          ),
        },
        {
          id: "how-we-use",
          title: "How we use it",
          body: (
            <ul>
              <li>to reply to you and book your visit;</li>
              <li>to prepare and dispense your medicines;</li>
              <li>to keep the records that the law requires of a pharmacy and clinic.</li>
            </ul>
          ),
        },
        {
          id: "sharing",
          title: "Who we share it with",
          body: (
            <>
              <p>We do not sell your personal information or use it for advertising. We share it only when we must, for example with a laboratory handling your test, or where the law requires it.</p>
              <p>WhatsApp and email are run by other companies, who handle your messages under their own privacy policies.</p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies",
          body: <p>This website does not use cookies or track you from one site to another. The only thing it keeps in your browser is a note that you have closed the cookie notice. See our <Link href="/cookie-policy/">Cookie Policy</Link>.</p>,
        },
        {
          id: "your-rights",
          title: "Your rights",
          body: (
            <>
              <p>Under the Data Protection Act, 2019 you have the right to:</p>
              <ul>
                <li>be told how your personal information is used;</li>
                <li>see the personal information we hold about you;</li>
                <li>ask us to correct anything that is wrong;</li>
                <li>ask us to delete information we no longer need, unless the law requires us to keep it;</li>
                <li>object to how we use your information.</li>
              </ul>
              <p>To use any of these rights, contact us at <Email />. If you are not happy with our answer, you can complain to the Office of the Data Protection Commissioner (<a href="https://www.odpc.go.ke" target="_blank" rel="noopener noreferrer">odpc.go.ke</a>).</p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: <p>We may update this policy from time to time. The date at the top shows when it last changed. See also our <Link href="/terms-of-use/">Terms of Use</Link>.</p>,
        },
      ]}
    />
  )
}
