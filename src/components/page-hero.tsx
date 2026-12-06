import Image from "next/image"
import Link from "next/link"

type Props = {
  eyebrow: string
  title: React.ReactNode
  text?: React.ReactNode
  image?: string
  /** CSS object-position, to keep the important part of the photograph in frame. */
  focus?: string
  crumbs?: { label: string; href?: string }[]
  children?: React.ReactNode
}

/** Opening band for inner pages, as on the Quality Care site: a full-width photograph under a navy
 * wash with the page title, or the plain navy band when there is no photograph. */
export function PageHero({ eyebrow, title, text, image, focus = "50% 40%", crumbs, children }: Props) {
  return (
    <section className="band-navy relative isolate flex min-h-[46svh] items-end overflow-hidden pb-12 pt-32 sm:min-h-[50svh] sm:pb-16">
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 animate-kenburns object-cover" style={{ objectPosition: focus }} />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night/90 via-night/55 to-night/25" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night/70 via-night/25 to-transparent" />
        </>
      )}
      <div className="container-page">
        <div className="max-w-3xl">
          {crumbs && crumbs.length > 1 && (
            <nav aria-label="Breadcrumb" className="mb-6 animate-rise">
              <ol className="flex flex-wrap items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white/60">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden>/</span>}
                    {c.href ? <Link href={c.href} className="-my-2 inline-block py-2 hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-white/85">{c.label}</span>}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <p className="eyebrow animate-rise text-brand-soft">{eyebrow}</p>
          <h1 className="mt-5 animate-rise text-4xl text-white [animation-delay:120ms] sm:text-5xl lg:text-[3.4rem]">{title}</h1>
          {text && <p className="mt-6 max-w-2xl animate-rise text-lg text-white/85 [animation-delay:240ms]">{text}</p>}
          {children && <div className="mt-9 flex animate-rise flex-col gap-3 [animation-delay:360ms] sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
      </div>
    </section>
  )
}
