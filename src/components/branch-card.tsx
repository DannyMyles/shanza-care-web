import { Clock, MapPin, Navigation, Phone } from "lucide-react"
import type { Branch } from "@/content/site"

/** One confirmed branch: its name, where it is, when it's open and how to get there. */
export function BranchCard({ branch: b }: { branch: Branch }) {
  return (
    <div className="flex h-full flex-col card p-7">
      <h3 className="text-xl">{b.name}</h3>
      <ul className="mt-4 space-y-2 text-muted">
        <li className="flex items-start gap-2.5"><MapPin className="mt-1 size-4 shrink-0 text-brand" aria-hidden /> {b.area}</li>
        <li className="flex items-start gap-2.5"><Clock className="mt-1 size-4 shrink-0 text-brand" aria-hidden /> {b.hours}</li>
        {b.phone && (
          <li className="flex items-start gap-2.5">
            <Phone className="mt-1 size-4 shrink-0 text-brand" aria-hidden />
            <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="hover:text-ink">{b.phone}</a>
          </li>
        )}
      </ul>
      {b.map && (
        <a href={b.map} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-800 hover:text-ink">
          <Navigation className="size-4" aria-hidden /> Get directions
        </a>
      )}
    </div>
  )
}
