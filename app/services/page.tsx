import type { Metadata } from "next"
import Image from "next/image"
import { Check } from "lucide-react"
import { services } from "@/lib/site"
import { Container, Eyebrow } from "@/components/ui"
import { CtaBand, PageIntro } from "@/components/page-intro"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Social media marketing, communication strategy, stakeholder and community engagement, research, data and digital design, and capacity building from Qwela Systems.",
}

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Communication, engagement and evidence, working together."
        intro="We offer five connected services. Engage us for a single piece of work, or combine services into an integrated programme that runs from first insight to final evaluation."
      />

      <nav aria-label="Services on this page" className="border-b border-border bg-card">
        <Container>
          <ul className="flex gap-6 overflow-x-auto py-5 text-sm">
            {services.map((service) => (
              <li key={service.slug} className="shrink-0">
                <a
                  href={`#${service.slug}`}
                  className="text-muted-foreground transition-colors hover:text-accent"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {services.map((service, i) => (
        <section
          key={service.slug}
          id={service.slug}
          aria-labelledby={`${service.slug}-heading`}
          className={`scroll-mt-20 border-b border-border ${i % 2 === 1 ? "bg-card" : ""}`}
        >
          <Container className="grid gap-12 py-20 md:py-24 lg:grid-cols-12 lg:items-start">
            <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2 lg:col-start-8" : ""}`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-md lg:sticky lg:top-28">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <Reveal
              className={`flex flex-col gap-8 lg:col-span-6 ${
                i % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"
              }`}
            >
              <div className="flex flex-col gap-5">
                <Eyebrow>{`Service ${i + 1} of ${services.length}`}</Eyebrow>
                <h2
                  id={`${service.slug}-heading`}
                  className="text-balance font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl"
                >
                  {service.title}
                </h2>
                <p className="text-pretty font-serif text-xl italic leading-relaxed text-accent">
                  {service.summary}
                </p>
                <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-foreground">
                  What this can include
                </h3>
                <ul className="flex flex-col border-t border-border">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 border-b border-border py-3.5 text-foreground"
                    >
                      <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </Container>
        </section>
      ))}

      <CtaBand />
    </>
  )
}
