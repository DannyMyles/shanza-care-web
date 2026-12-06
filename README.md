# Shamza Care website

Next.js 16 + Tailwind 4 site for Shamza Care (pharmacy chain with clinic care), built on the Quality Care website
template (`../quality-care-website`): same header, footer, page bands, buttons, reveal animations and WhatsApp widget,
recoloured to the Shamza logo (navy `#0B2545`, medical blue `#1565C0`, gold `#E6B65C`; no green) with Inter, the
logo's typeface.

Shamza is presented as more than a clinic: three pillars from its logo, **Healthcare** (consultations, lab tests,
check-ups), **Pharmacy** (prescriptions, everyday medicines, pharmacist advice, repeat medicines) and **Wellness**
(vitamins, mother and baby, personal care and devices).

Pages: Home, About, Services (grouped by pillar), Branches, Health Tips, FAQ, Contact, Privacy Policy, Terms of Use, Cookie Policy. Cookies: an Accept / Reject banner as on the Quality Care site (`components/cookie-banner.tsx`, `lib/consent.ts`); "Cookie settings" in the footer reopens it. The answer is kept in localStorage, not a cookie, and a tiny `<head>` script stops the banner flashing for returning visitors. The site sets no cookies today, so both answers behave the same; load any future map, analytics or embed only when `useConsent()` returns "accepted", and list it in the Cookie Policy. All text lives in `src/content/site.ts`.

## Design notes

- Cards use the `card` utility in `globals.css` (white, rounded, soft shadow, no border). Use it for any new card.
- Buttons are square (as on the Quality Care site). Images and cards keep `rounded-lg`.
- Header: About, Services (dropdown), Health Tips, Contact and a "Book a visit" WhatsApp button. FAQ is linked from the footer and the homepage.
- The floating WhatsApp button shows on every page; on the homepage only, it waits until the visitor scrolls past the opening screen (it would cover the contact panel). The footer bottom row leaves room for it.
- Photos with faces are framed so the face is never under the menu or a card.
- Checked at 360, 390, 430, 768, 1024, 1360 and 1920 px wide: no sideways scrolling, tap targets at least 44 px.

## Photos

Free stock from Unsplash (Unsplash License: commercial use allowed, no attribution required), in
`public/images/photos/`, resized and stripped of metadata. They are stand-ins: the people are not Shamza staff and no
caption says they are. Replace them with Shamza's own photos when available. Credits: National Cancer Institute
(pharmacist at the counter, pharmacist at the shelves), Francisco Venâncio (clinic visit), Ato Aikins (smiling health
worker), Eben Kassaye (health worker with stethoscope), Hush Naidoo Jade Photography (capsules), Nappy (scrubs).

## Run

    npm install
    npm run dev                  # http://localhost:3290
    npm run build && npm start   # production, port 3290

Standalone (as the Quality Care site is run): `npm run bundle`, then from `.next/standalone`:
`PORT=3290 node server.js`.

## Contact

Phone and WhatsApp +254 780 727 869, email shamzaclinic@gmail.com. The contact form and the WhatsApp widget open
WhatsApp with the message already written: nothing is stored on the website, so there is no cookie banner or privacy
form handling yet. A server-side form (email, or straight into the pharmacy system) can replace it later.

## Still needed from the client

- The five branch names, locations and opening hours. Until they are added to `branches` in `site.ts`, the Branches page asks people to call or WhatsApp for their nearest branch (no placeholders are shown).
- Social media accounts, if any (none are linked until the client confirms them).
- A review of the Privacy Policy and Terms of Use by the client or their adviser.
- Confirm the services, especially which branches offer consultations and which lab tests are done.
- Photos of the branches and team, to replace the stock photos.
- Whether they work with medical insurance (not mentioned on the site until confirmed).
- Domain (`NEXT_PUBLIC_SITE_URL`), and privacy/terms pages if a stored form is added.

`static-preview/` holds the first one-page HTML mock-up (not part of the site).
