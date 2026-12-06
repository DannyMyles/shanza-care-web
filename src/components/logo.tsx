import Image from "next/image"
import Link from "next/link"
import { cn } from "./cn"

/** The Shamza Care logo: navy on light backgrounds, the white version on dark bands. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center", className)} aria-label="Shamza Care home">
      <Image
        src={tone === "light" ? "/images/brand/shamza-logo-reversed.svg" : "/images/brand/shamza-logo.svg"}
        alt="Shamza Care: Healthcare, Pharmacy & Wellness"
        width={650}
        height={140}
        className="h-11 w-auto sm:h-12"
        priority
        unoptimized
      />
    </Link>
  )
}
