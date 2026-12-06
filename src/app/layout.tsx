import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppWidget } from "@/components/whatsapp-widget"
import { CookieBanner } from "@/components/cookie-banner"
import { consentScript } from "@/lib/consent-script"
import { Providers } from "@/components/providers"
import { site } from "@/content/site"

// Inter: the typeface of the Shamza Care wordmark, used for every heading and all text.
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-inter", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Shamza Care – Healthcare, Pharmacy & Wellness", template: "%s | Shamza Care" },
  description: site.description,
  applicationName: site.name,
  icons: { icon: "/images/brand/shamza-mark.svg" },
  openGraph: { type: "website", siteName: site.name, locale: "en_KE", images: [{ url: "/images/photos/pharmacist-advice-counter.jpg", width: 1800, height: 1440 }] },
}

export const viewport: Viewport = { themeColor: "#0b2545" }

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "Pharmacy"],
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/images/brand/shamza-logo.svg`,
  email: site.email,
  telephone: site.phone.display,
  paymentAccepted: "Cash, M-Pesa",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the head script may add data-consent-set to <html> before React loads.
    <html lang="en-KE" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: consentScript }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-[60] rounded-lg bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppWidget />
          <CookieBanner />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
