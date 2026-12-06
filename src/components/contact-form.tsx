"use client"

import { useState } from "react"
import { AlertCircle } from "lucide-react"
import { cn } from "./cn"
import { WhatsAppIcon } from "./icons"
import { whatsappLink } from "@/content/site"

const topics = ["Book a consultation", "Lab test", "Check if a medicine is in stock", "Prescription refill", "Something else"]

type Values = { name: string; phone: string; topic: string; message: string }
type Errors = Partial<Record<keyof Values, string>>

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = "Please enter your name."
  if (!/^(\+?254|0)[17]\d{8}$/.test(v.phone.replace(/[\s-]/g, ""))) e.phone = "Enter a Kenyan mobile number, e.g. 0712 345 678."
  if (v.message.trim().length < 3) e.message = "Please tell us what you need."
  return e
}

/**
 * The message goes to Shamza on WhatsApp, already written, so nothing is stored on this website and
 * no email set-up is needed. A server-side form (email or straight into the pharmacy system) can
 * replace this later.
 */
export function ContactForm() {
  const [values, setValues] = useState<Values>({ name: "", phone: "", topic: topics[0], message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [tried, setTried] = useState(false)

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (tried) setErrors(validate(next))
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    setTried(true)
    const errs = validate(values)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(`contact-${first}`)?.focus()
      return
    }
    const text = `Hello Shamza Care,\n\n${values.topic}\n${values.message.trim()}\n\n${values.name.trim()} · ${values.phone.trim()}`
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer")
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2" aria-describedby="contact-note">
      <Field id="name" label="Your name" error={errors.name}>
        <input id="contact-name" autoComplete="name" value={values.name} onChange={set("name")} className={input(!!errors.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} />
      </Field>
      <Field id="phone" label="Phone number" error={errors.phone}>
        <input id="contact-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="07XX XXX XXX" value={values.phone} onChange={set("phone")} className={input(!!errors.phone)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "contact-phone-error" : undefined} />
      </Field>
      <Field id="topic" label="What do you need?" className="sm:col-span-2">
        <select id="contact-topic" value={values.topic} onChange={set("topic")} className={input(false)}>
          {topics.map((t) => <option key={t}>{t}</option>)}
        </select>
      </Field>
      <Field id="message" label="Message" error={errors.message} className="sm:col-span-2">
        <textarea id="contact-message" rows={5} value={values.message} onChange={set("message")} placeholder="Which medicine, or what you'd like to ask." className={cn(input(!!errors.message), "resize-y py-3.5")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} />
      </Field>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-note" className="text-sm text-muted">Opens WhatsApp with your message ready to send. For emergencies, go to the nearest hospital.</p>
        <button type="submit" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap bg-brand-100 px-7 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-brand-800 transition-colors hover:bg-brand-200">
          <WhatsAppIcon className="size-5" /> Send on WhatsApp
        </button>
      </div>
    </form>
  )
}

function input(invalid: boolean) {
  return cn(
    "block min-h-13 w-full rounded-lg border bg-mist px-4 text-[1rem] text-ink placeholder:text-muted/70 transition-all focus:bg-white focus:outline-none focus:ring-4",
    invalid ? "border-red-400 focus:border-red-500 focus:ring-red-100" : "border-line focus:border-brand focus:ring-brand-100",
  )
}

function Field({ id, label, error, className, children }: { id: string; label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={`contact-${id}`} className="mb-2 block text-sm font-semibold text-ink">{label}</label>
      {children}
      {error && (
        <p id={`contact-${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-700">
          <AlertCircle className="size-4" aria-hidden /> {error}
        </p>
      )}
    </div>
  )
}
