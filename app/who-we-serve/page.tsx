import type { Metadata } from "next"
import { audiences } from "@/lib/site"
import { Container, SectionHeading } from "@/components/ui"
import { CtaBand, PageIntro } from "@/components/page-intro"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = {
  title: "Who We Serve",
  description:
    "Qwela Systems works with companies and SMEs, NGOs, community organisations, government agencies, development programmes, schools and social enterprises.",
}

export default function WhoWeServePage() {
  return (
    <>
      <PageIntro
        eyebrow="Who we serve"
        title="Partners across business, government and civil society."
        intro="Our clients differ in size and mandate, but share a need to be understood by the people they serve. We tailor every engagement to that context."
        image="/images/field-research.png"
        imageAlt="A field researcher with a tablet interviewing a woman outside her home"
      />

      <section aria-labelledby="sectors-heading">
        <Container className="flex flex-col gap-14 py-20 md:py-28">
          <SectionHeading
            id="sectors-heading"
            eyebrow="Sectors"
            title="Seven kinds of organisation, one common goal."
          />
          <ul className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {audiences.map((audience, i) => (
              <li key={audience.title} className="bg-card">
                <Reveal delay={(i % 3) * 80} className="flex h-full flex-col gap-4 p-8 md:p-10">
                  <h2 className="font-serif text-3xl tracking-tight text-foreground">
                    {audience.title}
                  </h2>
                  <p className="text-pretty leading-relaxed text-muted-foreground">
                    {audience.description}
                  </p>
                </Reveal>
              </li>
            ))}
            <li className="flex flex-col justify-end gap-3 bg-primary p-8 text-primary-foreground md:p-10">
              <p className="font-serif text-2xl leading-snug">
                {"Don't see your organisation here?"}
              </p>
              <p className="text-sm leading-relaxed text-primary-foreground/75">
                {"If you need to reach, engage or understand people, we'd be glad to talk."}
              </p>
            </li>
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
