/**
 * Shamza Care's details. Contact details come from the client (6 Dec 2026). Branch names, locations
 * and opening hours have not been given yet (see `branches`). Do not add claims, numbers, reviews or
 * social media accounts the client has not given.
 */

export const site = {
  name: "Shamza Care",
  tagline: "Healthcare, Pharmacy & Wellness",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://shamzacare.co.ke",
  description:
    "Consultations, lab tests, prescriptions, everyday medicines and wellness care across five Shamza Care branches in Kenya. Call or WhatsApp 0780 727 869.",
  purpose: "Healthcare, pharmacy and wellness, all in one place.",
  email: "shamzaclinic@gmail.com",
  phone: { display: "+254 780 727 869", short: "0780 727 869", href: "tel:+254780727869" },
  /** WhatsApp: international format without "+". */
  whatsapp: "254780727869",
}

export const whatsappLink = (text?: string) => `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`

export type Pillar = "healthcare" | "pharmacy" | "wellness"
export type ServiceIcon = "prescription" | "pill" | "chat" | "stethoscope" | "repeat" | "heart" | "lab" | "activity" | "baby" | "leaf"
export type Service = { slug: string; pillar: Pillar; title: string; summary: string; points: string[]; icon: ServiceIcon }

/**
 * Shamza Care is more than a clinic or a chemist (the user, 6 Dec 2026): its three pillars are the ones
 * in its logo. Clinic and lab services follow the Shamza Care system brief (consultations, lab tests);
 * confirm with the client which branches offer them.
 */
export const pillars: { id: Pillar; title: string; lead: string; text: string; photo: keyof typeof photos }[] = [
  { id: "healthcare", title: "Healthcare", lead: "See a clinician", text: "Consultations, lab tests and check-ups, with any medicines you need given in the same visit.", photo: "clinic" },
  { id: "pharmacy", title: "Pharmacy", lead: "Get your medicines", text: "Prescriptions and everyday medicines, in date and explained by a pharmacist.", photo: "shelves" },
  { id: "wellness", title: "Wellness", lead: "Stay well", text: "Vitamins, mother and baby care, personal care and health devices for home.", photo: "capsules" },
]

export const services: Service[] = [
  // Healthcare
  {
    slug: "consultations",
    pillar: "healthcare",
    title: "Doctor consultations",
    icon: "stethoscope",
    summary: "See a clinician for common illnesses, infections and minor injuries, then collect any medicines prescribed in the same visit.",
    points: ["Adults and children", "Medicines prescribed and given in one visit", "Your records kept private"],
  },
  {
    slug: "lab-tests",
    pillar: "healthcare",
    title: "Laboratory tests",
    icon: "lab",
    summary: "Common tests done on the spot or sent for analysis, so your clinician can treat you with the full picture.",
    points: ["Blood sugar, malaria, typhoid and more", "Results explained by your clinician", "Ask which branch offers which test"],
  },
  {
    slug: "check-ups",
    pillar: "healthcare",
    title: "Check-ups & long-term care",
    icon: "activity",
    summary: "Regular checks for blood pressure, diabetes and other long-term conditions, with your treatment kept on record.",
    points: ["Blood pressure and blood sugar checks", "Follow-up visits", "Your history kept on file for next time"],
  },
  // Pharmacy
  {
    slug: "prescriptions",
    pillar: "pharmacy",
    title: "Prescriptions",
    icon: "prescription",
    summary: "Bring a prescription from any doctor or hospital and we fill it, with clear instructions on how and when to take each medicine.",
    points: ["Prescriptions from any doctor or hospital", "Send a photo on WhatsApp and we'll tell you when it's ready", "Instructions written on every pack"],
  },
  {
    slug: "everyday-medicines",
    pillar: "pharmacy",
    title: "Everyday medicines",
    icon: "pill",
    summary: "Pain relief, cold and flu, allergy, stomach care and first aid, available over the counter at every branch.",
    points: ["Pain, fever, cold and flu", "Allergy and stomach care", "First aid and wound care"],
  },
  {
    slug: "pharmacist-advice",
    pillar: "pharmacy",
    title: "Pharmacist advice",
    icon: "chat",
    summary: "Not sure what to take? Talk to a pharmacist about symptoms, side effects or how your medicines work together.",
    points: ["Which medicine suits your symptoms", "Side effects and what to avoid", "Medicines for children, pregnancy and older people"],
  },
  {
    slug: "repeat-medicines",
    pillar: "pharmacy",
    title: "Repeat medicines",
    icon: "repeat",
    summary: "On long-term treatment for blood pressure, diabetes or asthma? We keep your regular medicines ready for you.",
    points: ["Blood pressure, diabetes, asthma and more", "Your regular order ready when you come", "Collect from the branch nearest you"],
  },
  // Wellness
  {
    slug: "vitamins-nutrition",
    pillar: "wellness",
    title: "Vitamins & nutrition",
    icon: "leaf",
    summary: "Vitamins, minerals and supplements for every age, with honest advice on what's worth taking.",
    points: ["Multivitamins and immune support", "Supplements for pregnancy and older age", "Advice on what you actually need"],
  },
  {
    slug: "mother-and-baby",
    pillar: "wellness",
    title: "Mother & baby",
    icon: "baby",
    summary: "Everything for pregnancy, new mothers and babies, from vitamins to nappies and baby care.",
    points: ["Pregnancy and breastfeeding care", "Baby care and feeding", "Advice on medicines safe for mother and baby"],
  },
  {
    slug: "personal-care",
    pillar: "wellness",
    title: "Personal care & devices",
    icon: "heart",
    summary: "Skin, hair and oral care, plus health devices to keep an eye on your health at home.",
    points: ["Skin, hair and oral care", "Blood pressure monitors and glucometers", "Thermometers and first-aid kits"],
  },
]

export const servicesIn = (p: Pillar) => services.filter((s) => s.pillar === p)

/** What the pharmacy system behind Shamza Care actually enforces (see the shamza_care app). */
export const promises = [
  { title: "Always in date", text: "Every medicine carries its batch and expiry date. The oldest stock goes out first, and anything expired can't be sold." },
  { title: "Safety first", text: "Prescription medicines are given only against a prescription, and a recalled batch is stopped at every branch at once." },
  { title: "Easy to pay", text: "Pay with M-Pesa or cash and get a proper receipt every time." },
  { title: "Your records stay private", text: "Your health information is kept confidential and seen only by the staff caring for you." },
]

export type Branch = { name: string; area: string; hours: string; phone?: string; map?: string }

/**
 * Shamza Care's branches. Empty until the client sends each branch's name, location and hours: while
 * it is empty the site asks people to call or WhatsApp for their nearest branch instead of showing
 * placeholders. Add one entry per branch, e.g.
 *   { name: "Shamza Care Kitengela", area: "Namanga Road, opposite …", hours: "Mon–Sat 8:00–20:00", map: "https://maps.google.com/?q=…" }
 */
export const branches: Branch[] = []

/** What every branch offers, from the Shamza Care system brief (which branches run a clinic or lab is still to confirm). */
export const branchOffer = [
  "Prescriptions filled and explained",
  "Everyday medicines and pharmacist advice",
  "Wellness, mother and baby, and personal care",
  "M-Pesa or cash, with a receipt every time",
  "Stock from any branch, sent to yours",
]

/** The logo links home, so the menu has no "Home" item. */
export const nav = [
  { label: "About", href: "/about-us/" },
  { label: "Services", href: "/services/" },
  { label: "Health Tips", href: "/health-tips/" },
  { label: "Contact", href: "/contact-us/" },
]

/** The menu's main button: book a visit on WhatsApp (as "Book a class" on the Quality Care site). */
export const bookVisit = { label: "Book a visit", text: "Hello Shamza Care, I'd like to book a consultation. My preferred branch and time: " }

/** Short facts for the strip under the homepage hero: all from Shamza's own brief (Nov 2026). */
export const facts = [
  { value: "5 branches", label: "Every one stocked from our own central store" },
  { value: "1 central store", label: "Every medicine checked in by batch and expiry" },
  { value: "M-Pesa or cash", label: "With a receipt every time" },
  { value: "3 kinds of care", label: "Healthcare, pharmacy and wellness" },
]

/** "Who we are": healthcare, pharmacy and wellness, five branches and a central store (client's brief). */
export const about = {
  title: "More than a clinic. More than a chemist.",
  body: [
    "Shamza Care brings healthcare, pharmacy and wellness together under one name. See a clinician, have tests done, collect your medicines and pick up what keeps you well, across five branches supplied from our own central store.",
    "Behind the counter is a team that knows your medicines and takes time to explain them. Behind the scenes, every pack is recorded from the day it arrives to the day it's dispensed, so what you take home is genuine, in date and right for you.",
  ],
}

/** How getting a prescription filled works. */
export const steps = [
  { title: "Send or bring your prescription", text: "Walk into any branch, or send a clear photo of the prescription on WhatsApp." },
  { title: "We check and prepare it", text: "A pharmacist checks the prescription, picks in-date stock and writes clear instructions on every pack." },
  { title: "Collect and pay your way", text: "Pick it up at your branch and pay with M-Pesa or cash. Ask us anything before you go." },
]


export const faqGroups = [
  { id: "medicines", label: "Medicines & prescriptions" },
  { id: "visits", label: "Visits & hours" },
  { id: "pay", label: "Paying & returns" },
  { id: "safety", label: "Safety & privacy" },
]

/**
 * The Health Tips page: general, widely accepted advice a pharmacist gives every day. Nothing here is
 * specific to Shamza, and every topic ends by sending people to a pharmacist or clinician, not to self-treat.
 */
export const healthTopics: { id: string; title: string; intro: string; tips: { title: string; text: string }[] }[] = [
  {
    id: "using-medicines",
    title: "Using medicines safely",
    intro: "Most problems with medicines come from small slips: a missed dose, the wrong spoon, an old pack.",
    tips: [
      { title: "Finish your antibiotics", text: "Take the full course even when you feel better. Stopping early helps infections come back stronger." },
      { title: "Check the expiry date", text: "Don't use medicines past their expiry date, and bring old ones to us rather than throwing them in the bin." },
      { title: "Store medicines well", text: "Keep them cool, dry and out of children's reach. The bathroom cabinet is usually too warm and damp." },
      { title: "Never share prescriptions", text: "A medicine that helped someone else may harm you. Ask a pharmacist before taking anything new." },
      { title: "Tell us everything you take", text: "Herbal remedies, supplements and other medicines can interact. Bring a list or the packs when you visit." },
    ],
  },
  {
    id: "children",
    title: "Children's medicines",
    intro: "Children are not small adults: doses depend on age and weight.",
    tips: [
      { title: "Use the measuring syringe or cup", text: "Kitchen spoons vary a lot. Always measure with the device that comes with the medicine." },
      { title: "Check the age on the pack", text: "Some medicines are not suitable for babies or young children. Ask before giving anything new." },
      { title: "Watch for danger signs", text: "A baby who won't feed, a fit, fast breathing or a very high fever needs a clinician straight away." },
    ],
  },
  {
    id: "long-term",
    title: "Blood pressure & diabetes",
    intro: "Long-term conditions are managed day by day, mostly at home.",
    tips: [
      { title: "Take them even when you feel fine", text: "High blood pressure and high sugar often cause no symptoms. Your medicines work only if you keep taking them." },
      { title: "Check your numbers regularly", text: "Have your blood pressure and blood sugar checked as often as your clinician advises, and keep a note of the results." },
      { title: "Don't run out", text: "Collect your next supply before the last one ends. Ask us to have your regular medicines ready." },
    ],
  },
  {
    id: "common-illness",
    title: "Fever, malaria & diarrhoea",
    intro: "Common illnesses, and when they need more than rest.",
    tips: [
      { title: "Test before treating malaria", text: "A fever is not always malaria. A quick test makes sure you get the right treatment, and then finish the full course." },
      { title: "Sleep under a treated net", text: "It is one of the simplest ways to prevent malaria, especially for children and pregnant women." },
      { title: "Replace lost fluids", text: "For diarrhoea, oral rehydration salts (ORS), plus zinc for children, help most. See a clinician if there is blood, high fever or signs of dehydration." },
    ],
  },
  {
    id: "pregnancy",
    title: "Pregnancy & breastfeeding",
    intro: "Many medicines pass to the baby, so check first.",
    tips: [
      { title: "Ask before taking anything", text: "Including painkillers, herbal remedies and supplements. A pharmacist can tell you what is safe." },
      { title: "Take your folic acid and iron", text: "As advised by your clinician during pregnancy, they help your baby develop and keep you strong." },
    ],
  },
]

/** The homepage's four tips: the first topic's, so the wording lives in one place. */
export const tips = healthTopics[0].tips.slice(0, 4)

/** Frequently asked questions. Answers reflect how Shamza's pharmacy system works; no branch hours are given until the client confirms them. */
export const faqs = [
  { q: "Can I pay with M-Pesa?", group: "pay", a: "Yes. Every branch takes M-Pesa and cash, and you get a receipt for every sale." },
  { q: "Can I send my prescription on WhatsApp?", group: "medicines", a: `Yes. Send a clear photo to ${site.phone.display} and tell us which branch you'll collect from. We'll let you know when it's ready. Bring the original prescription when you collect.` },
  { q: "Do I need a prescription for antibiotics?", group: "medicines", a: "Yes. Under Kenyan law, antibiotics and other prescription-only medicines are given only against a valid prescription. A pharmacist can advise you on over-the-counter options, or you can see one of our clinicians." },
  { q: "What if my branch doesn't have a medicine?", group: "medicines", a: "Ask us. We can check stock at every branch and have it sent from the central store or another branch to the one nearest you." },
  { q: "How do I know my medicines are genuine and in date?", group: "safety", a: "Every pack is recorded by batch and expiry date from the day it reaches our store. The oldest stock goes out first, expired stock can't be sold, and if a manufacturer recalls a batch it is stopped at every branch at once." },
  { q: "Do I need an appointment to see a clinician?", group: "visits", a: "You can walk in, or call or WhatsApp us first to check when a clinician is available at your branch." },
  { q: "Is my health information kept private?", group: "safety", a: "Yes. Your records are confidential and seen only by the staff caring for you." },
  { q: "Can I return medicines?", group: "pay", a: "For your safety, medicines that have left the pharmacy generally can't be resold. If something is wrong with what you were given, bring it back with your receipt and we'll put it right." },
  { q: "What are your opening hours?", group: "visits", a: `Hours differ by branch. Call or WhatsApp us on ${site.phone.display} and we'll tell you when the branch nearest you is open. In an emergency, go straight to the nearest hospital.` },
]

/**
 * Photographs: free stock from Unsplash (Unsplash License: free for commercial use, no attribution
 * required). They are stand-ins until Shamza sends photos of its own branches and staff; the people
 * shown are not Shamza staff, so captions never say they are.
 */
export const photos = {
  hero: { src: "/images/photos/pharmacist-advice-counter.jpg", alt: "A pharmacist explaining a medicine to a customer at the counter", credit: "National Cancer Institute on Unsplash" },
  shelves: { src: "/images/photos/pharmacist-shelves.jpg", alt: "A pharmacist taking a medicine box from the shelves", credit: "National Cancer Institute on Unsplash" },
  clinic: { src: "/images/photos/clinic-visit.jpg", alt: "A clinician at her desk with a young patient", credit: "Francisco Venâncio on Unsplash" },
  smiling: { src: "/images/photos/health-worker-smiling.jpg", alt: "A smiling health worker in a white coat", credit: "Ato Aikins on Unsplash" },
  stethoscope: { src: "/images/photos/health-worker-stethoscope.jpg", alt: "A health worker holding a stethoscope", credit: "Eben Kassaye on Unsplash" },
  capsules: { src: "/images/photos/capsules.jpg", alt: "White capsules", credit: "Hush Naidoo Jade Photography on Unsplash" },
  scrubs: { src: "/images/photos/scrubs-stethoscope.jpg", alt: "A stethoscope over blue scrubs", credit: "Nappy on Unsplash" },
}
