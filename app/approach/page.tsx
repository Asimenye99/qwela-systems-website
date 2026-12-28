import type { Metadata } from "next"
import Image from "next/image"
import { Container, SectionHeading } from "@/components/ui"
import { CtaBand, PageIntro } from "@/components/page-intro"
import { StagesTimeline } from "@/components/stages-timeline"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "The Qwela Systems five-stage methodology: Listen, Understand, Plan, Deliver and Learn.",
}

const principles = [
  {
    title: "Context before content",
    description:
      "We do not arrive with ready-made answers. Each assignment is shaped by the people, places and evidence involved.",
  },
  {
    title: "Co-created, not imposed",
    description:
      "Clients, partners and communities help design the work, which builds ownership and makes results more durable.",
  },
  {
    title: "Measured from the start",
    description:
      "We agree indicators at the planning stage, so progress can be tracked and reported with confidence.",
  },
]

export default function ApproachPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our approach"
        title="Listen. Understand. Plan. Deliver. Learn."
        intro="Our five-stage methodology keeps every engagement grounded in context, shaped with the people it affects and accountable to the results it promised."
        image="/images/listening-session.png"
        imageAlt="A facilitator listening attentively and taking notes during a small group discussion"
      />

      <section aria-labelledby="method-heading">
        <Container className="flex flex-col gap-16 py-20 md:py-28">
          <SectionHeading
            id="method-heading"
            eyebrow="The methodology"
            title="Five stages, one continuous loop."
            intro="The final stage feeds directly into the first. What we learn shapes what we listen for next, for you and for the communities you serve."
          />
          <StagesTimeline detailed />
        </Container>
      </section>

      <section aria-labelledby="principles-heading" className="border-t border-border bg-card">
        <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md lg:col-span-5">
            <Image
              src="/images/workshop.png"
              alt="Professionals collaborating around tables during a planning workshop"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7">
            <SectionHeading
              id="principles-heading"
              eyebrow="Principles"
              title="What holds the method together."
            />
            <ul className="flex flex-col border-t border-border">
              {principles.map((principle, i) => (
                <li key={principle.title} className="border-b border-border py-6">
                  <Reveal delay={i * 80} className="flex flex-col gap-2">
                    <h3 className="font-serif text-2xl tracking-tight text-foreground">
                      {principle.title}
                    </h3>
                    <p className="text-pretty leading-relaxed text-muted-foreground">
                      {principle.description}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
