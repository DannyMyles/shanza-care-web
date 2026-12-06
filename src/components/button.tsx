import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { cn } from "./cn"

type Variant = "primary" | "light" | "outline" | "outline-light" | "text"

const styles: Record<Variant, string> = {
  primary: "bg-brand-100 text-brand-800 hover:bg-brand-200",
  light: "bg-white text-ink hover:bg-brand-100",
  outline: "border border-ink/25 text-ink hover:border-brand-800/40 hover:bg-brand-100 hover:text-brand-800",
  "outline-light": "border border-white/50 text-white hover:border-white hover:bg-white hover:text-ink",
  text: "px-0! min-h-11! text-ink underline decoration-brand/50 underline-offset-[6px] hover:decoration-ink",
}

type Props = {
  href: string
  children: React.ReactNode
  variant?: Variant
  /** A small arrow after the label (default on). */
  arrow?: boolean
  icon?: React.ReactNode
  className?: string
  external?: boolean
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">

/** Square, letter-spaced button (as on the Quality Care site). Links to other sites, phones and email open as plain links. */
export function ButtonLink({ href, children, variant = "primary", arrow = true, icon, className, external, ...rest }: Props) {
  const cls = cn(
    "group/btn inline-flex min-h-12 items-center justify-center gap-2.5 px-7 text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
    styles[variant],
    className,
  )
  const offsite = /^https?:/.test(href) || external
  const Icon = offsite ? ArrowUpRight : ArrowRight
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && !icon && <Icon className="size-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5" aria-hidden />}
    </>
  )
  return /^(tel:|mailto:|https?:)/.test(href) || external ? (
    <a href={href} className={cls} {...(offsite ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  )
}
