import type { Metadata } from "next"
import { malawi2063, sdgs } from "@/lib/site"
import { Container, SectionHeading } from "@/components/ui"
import { CtaBand, PageIntro } from "@/components/page-intro"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = {
  title: "Impact",
  description:
    "How Qwela Systems aligns its work with Malawi 2063 and the Sustainable Development Goals.",
}

export default function ImpactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Impact"
        title="Contributing to national and global goals."
        intro="We design our work to support Malawi's long-term development agenda and the Sustainable Development Goals, and we build measurement into every assignment so contribution can be evidenced, not assumed."
        image="/images/impact-school.png"
        imageAlt="Secondary school students in uniform walking toward their school with green hills behind"
      />

      <section aria-labelledby="mw2063-heading">
        <Container className="grid gap-14 py-20 md:py-28 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <SectionHeading
              id="mw2063-heading"
              eyebrow="Malawi 2063"
              title="Supporting the national vision."
              intro="Malawi 2063 sets out the country's aspiration to become an inclusively wealthy and self-reliant industrialised upper-middle-income nation. Our services connect most directly with these enablers."
            />
          </div>
          <ul className="flex flex-col border-t border-border lg:col-span-7 lg:col-start-6">
            {malawi2063.map((item, i) => (
              <li key={item.title} className="border-b border-border py-7">
                <Reveal delay={i * 60} className="grid gap-2 md:grid-cols-5 md:gap-8">
                  <h3 className="font-serif text-2xl leading-snug tracking-tight text-foreground md:col-span-2">
                    {item.title}
                  </h3>
                  <p className="text-pretty leading-relaxed text-muted-foreground md:col-span-3">
                    {item.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="sdg-heading" className="bg-primary text-primary-foreground">
        <Container className="flex flex-col gap-14 py-20 md:py-28">
          <SectionHeading
            id="sdg-heading"
            eyebrow="Sustainable Development Goals"
            title="Where our work meets the Global Goals."
            intro="Communication, engagement and evidence are cross-cutting. These are the goals our services are best placed to support."
            inverted
          />
          <ul className="grid gap-px overflow-hidden rounded-md border border-primary-foreground/15 bg-primary-foreground/15 md:grid-cols-2 lg:grid-cols-3">
            {sdgs.map((goal, i) => (
              <li key={goal.number} className="bg-primary">
                <Reveal delay={(i % 3) * 80} className="flex h-full flex-col gap-4 p-8">
                  <p className="font-serif text-6xl leading-none text-accent">
                    <span className="sr-only">SDG </span>
                    {goal.number}
                  </p>
                  <h3 className="font-serif text-2xl tracking-tight">{goal.title}</h3>
                  <p className="text-pretty text-sm leading-relaxed text-primary-foreground/75">
                    {goal.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="measure-heading">
        <Container className="grid gap-10 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="measure-heading"
              eyebrow="Measuring contribution"
              title="Impact you can report on."
            />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              For every assignment we agree a small set of meaningful indicators
              with our clients, linked where relevant to programme results
              frameworks, national priorities and SDG targets.
            </p>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              We track reach and engagement, but also understanding, attitudes
              and action, and we report honestly on what worked, what did not
              and what we recommend next.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
