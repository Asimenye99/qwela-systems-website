import Image from "next/image"
import { ButtonLink, Container, Eyebrow, TextLink } from "@/components/ui"

export function PageIntro({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  eyebrow: string
  title: string
  intro: string
  image?: string
  imageAlt?: string
}) {
  return (
    <section className="border-b border-border">
      <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="animate-rise">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1
            className="animate-rise text-balance font-serif text-5xl leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            {title}
          </h1>
          <p
            className="animate-rise max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "160ms" }}
          >
            {intro}
          </p>
        </div>
        {image && (
          <div
            className="animate-rise relative aspect-[4/3] overflow-hidden rounded-md lg:col-span-5"
            style={{ animationDelay: "240ms" }}
          >
            <Image
              src={image}
              alt={imageAlt ?? ""}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </Container>
      <div aria-hidden className="bg-brand-gradient h-1 w-full animate-draw" />
    </section>
  )
}

export function CtaBand() {
  return (
    <section className="bg-brand-gradient text-primary-foreground" aria-labelledby="cta-heading">
      <Container className="flex flex-col gap-10 py-20 md:py-28 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-5">
          <Eyebrow inverted>Start a conversation</Eyebrow>
          <h2
            id="cta-heading"
            className="text-balance font-serif text-4xl leading-tight tracking-tight md:text-5xl"
          >
            Have an idea, a programme or a message that needs to connect?
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-primary-foreground">
            Tell us what you are working towards. We will listen first, then
            propose a practical way forward.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-8">
          <ButtonLink href="/contact" variant="light">
            Work With Us
          </ButtonLink>
          <TextLink href="/services" inverted>
            Explore Our Services
          </TextLink>
        </div>
      </Container>
    </section>
  )
}
