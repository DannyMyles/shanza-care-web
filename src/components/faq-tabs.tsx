"use client"

import { useState } from "react"
import { cn } from "./cn"
import { faqGroups, faqs } from "@/content/site"

/** Questions split into topic tabs (an idea from halthaconnect.com), each answer opening in place. */
export function FaqTabs() {
  const [group, setGroup] = useState<string>("all")
  const shown = group === "all" ? faqs : faqs.filter((f) => f.group === group)
  return (
    <div>
      <div role="tablist" aria-label="Question topics" className="flex flex-wrap gap-2">
        {[{ id: "all", label: "All questions" }, ...faqGroups].map((g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={group === g.id}
            onClick={() => setGroup(g.id)}
            className={cn("px-4 py-2 text-sm font-semibold transition-colors", group === g.id ? "bg-brand text-white" : "bg-brand-100 text-brand-800 hover:bg-brand-200")}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-8 divide-y divide-line border-y border-line">
        {shown.map((f, i) => (
          <details key={f.q} className="group py-6" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-2xl text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
