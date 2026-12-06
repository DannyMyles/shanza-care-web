import { Activity, Baby, CalendarCheck, FileText, FlaskConical, HeartPulse, Leaf, Lock, MessageCircle, Pill, Repeat, ShieldCheck, Smartphone, Stethoscope } from "lucide-react"
import type { ServiceIcon } from "@/content/site"
import { cn } from "./cn"

const SERVICE = { prescription: FileText, pill: Pill, chat: MessageCircle, stethoscope: Stethoscope, repeat: Repeat, heart: HeartPulse, lab: FlaskConical, activity: Activity, baby: Baby, leaf: Leaf }
const PROMISE = [CalendarCheck, ShieldCheck, Smartphone, Lock]

/** A pale blue square with a line icon, as on the Quality Care site's light buttons. */
export function IconBox({ icon: Icon, solid, className }: { icon: React.ComponentType<{ className?: string; strokeWidth?: number }>; solid?: boolean; className?: string }) {
  return (
    <span className={cn("grid size-12 shrink-0 place-items-center rounded-lg", solid ? "bg-brand text-white" : "bg-brand-100 text-brand-800", className)}>
      <Icon className="size-[1.35rem]" strokeWidth={1.75} />
    </span>
  )
}

export const serviceIcon = (name: ServiceIcon) => SERVICE[name]
export const promiseIcon = (i: number) => PROMISE[i % PROMISE.length]

/** WhatsApp's own mark, drawn inline so it needs no third-party script. */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="currentColor">
      <path d="M16.04 3C9.08 3 3.42 8.63 3.42 15.57c0 2.22.59 4.39 1.7 6.3L3.3 28.5l6.83-1.78a12.6 12.6 0 0 0 5.9 1.5h.01c6.96 0 12.62-5.64 12.62-12.58 0-3.36-1.31-6.52-3.7-8.9A12.57 12.57 0 0 0 16.04 3Zm0 23.07h-.01a10.5 10.5 0 0 1-5.34-1.46l-.38-.23-4.05 1.06 1.08-3.94-.25-.4a10.4 10.4 0 0 1-1.6-5.53c0-5.77 4.71-10.46 10.55-10.46 2.82 0 5.47 1.09 7.46 3.08a10.37 10.37 0 0 1 3.09 7.4c0 5.77-4.72 10.48-10.55 10.48Zm5.78-7.84c-.32-.16-1.88-.92-2.17-1.03-.29-.1-.5-.16-.71.16-.21.32-.82 1.02-1 1.23-.19.21-.37.24-.69.08-.32-.16-1.33-.49-2.54-1.56a9.5 9.5 0 0 1-1.76-2.18c-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.07-1.1 2.62 0 1.55 1.13 3.04 1.29 3.25.16.21 2.22 3.38 5.37 4.74.75.32 1.34.52 1.8.66.75.24 1.44.2 1.98.12.6-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  )
}
