import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { ReactNode } from "react"

export function Container({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`mx-auto w-full max-w-7xl px-6 lg:px-10 ${className}`}>{children}</div>
}

export function Eyebrow({
  children,
  inverted = false,
}: {
  children: ReactNode
  inverted?: boolean
}) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] ${
        inverted ? "text-primary-foreground/70" : "text-accent"
      }`}
    >
      <span aria-hidden className="bg-brand-gradient h-0.5 w-8 rounded-full" />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  inverted = false,
  id,
}: {
  eyebrow: string
  title: string
  intro?: string
  inverted?: boolean
  id?: string
}) {
  return (
    <div className="flex max-w-3xl flex-col gap-5">
      <Eyebrow inverted={inverted}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={`text-balance font-serif text-4xl leading-tight tracking-tight md:text-5xl ${
          inverted ? "text-primary-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`text-pretty text-lg leading-relaxed ${
            inverted ? "text-primary-foreground/75" : "text-muted-foreground"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  )
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string
  children: ReactNode
  variant?: "primary" | "light"
}) {
  const styles =
    variant === "primary"
      ? "bg-brand-gradient text-accent-foreground shadow-lg shadow-accent/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/40"
      : "bg-primary-foreground text-primary hover:-translate-y-0.5 hover:text-accent"
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${styles}`}
    >
      {children}
      <ArrowRight className="size-4" aria-hidden />
    </Link>
  )
}

export function TextLink({
  href,
  children,
  inverted = false,
}: {
  href: string
  children: ReactNode
  inverted?: boolean
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 border-b pb-1 text-sm font-medium tracking-wide transition-colors ${
        inverted
          ? "border-primary-foreground/40 text-primary-foreground hover:border-primary-foreground"
          : "border-foreground/30 text-foreground hover:border-accent hover:text-accent"
      }`}
    >
      {children}
      <ArrowRight
        className="size-4 transition-transform group-hover:translate-x-1"
        aria-hidden
      />
    </Link>
  )
}
