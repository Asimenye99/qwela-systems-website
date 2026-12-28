import type { Metadata } from "next"
import { values } from "@/lib/site"
import { Container, Eyebrow, SectionHeading } from "@/components/ui"
import { CtaBand, PageIntro } from "@/components/page-intro"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Qwela Systems is a Malawian communications and development consultancy founded by Doreen Ndovi. Learn about our vision, mission and values.",
}

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About us"
        title="A consultancy built on connection."
        intro="Qwela Systems was registered in Malawi in July 2024 to bring strategic communication, research, data and digital design together in one practice, so organisations can reach people, engage them meaningfully and show what changed."
        image="/images/listening-session.png"
        imageAlt="A facilitator taking notes while women share their views in a small group discussion"
      />

      <section aria-labelledby="vision-heading">
        <Container className="grid gap-12 py-20 md:grid-cols-2 md:py-28">
          <Reveal className="flex flex-col gap-5 border-t-2 border-primary pt-8">
            <Eyebrow>Our vision</Eyebrow>
            <h2 id="vision-heading" className="text-balance font-serif text-3xl leading-snug tracking-tight text-foreground md:text-4xl">
              Organisations and communities connected by clear ideas and shared
              understanding, working together for lasting impact.
            </h2>
          </Reveal>
          <Reveal delay={120} className="flex flex-col gap-5 border-t-2 border-accent pt-8">
            <Eyebrow>Our mission</Eyebrow>
            <p className="text-balance font-serif text-3xl leading-snug tracking-tight text-foreground md:text-4xl">
              To help organisations communicate effectively, engage communities
              and measure impact through strategy, research, data and digital
              design.
            </p>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="values-heading" className="border-t border-border bg-card">
        <Container className="flex flex-col gap-14 py-20 md:py-28">
          <SectionHeading
            id="values-heading"
            eyebrow="Our values"
            title="Five commitments that shape how we work."
          />
          <ul className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value, i) => (
              <li key={value.title} className="bg-card">
                <Reveal delay={i * 80} className="flex h-full flex-col gap-4 p-8">
                  <h3 className="font-serif text-3xl tracking-tight text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="founder-heading">
        <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div
              role="img"
              aria-label="Monogram for Doreen Ndovi. Founder portrait to be supplied."
              className="relative flex aspect-[4/5] items-end overflow-hidden rounded-md bg-primary p-8"
            >
              <span aria-hidden className="absolute inset-0 flex items-center justify-center font-serif text-[10rem] italic leading-none text-primary-foreground/90">
                DN
              </span>
              <span aria-hidden className="relative text-xs uppercase tracking-[0.2em] text-primary-foreground/60">
                Founder portrait to be supplied
              </span>
            </div>
          </div>
          <Reveal className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
            <Eyebrow>Founder</Eyebrow>
            <div className="flex flex-col gap-2">
              <h2 id="founder-heading" className="font-serif text-5xl tracking-tight text-foreground">
                Doreen Ndovi
              </h2>
              <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
                Founder, Qwela Systems
              </p>
            </div>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Doreen founded Qwela Systems with a simple conviction: that
              development succeeds when people understand one another. She
              established the consultancy to give organisations in Malawi and
              beyond access to communication, engagement and research support
              that is strategic, evidence-based and rooted in local context.
            </p>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Under her leadership, Qwela Systems brings a collaborative,
              listening-first approach to every assignment, working alongside
              clients and communities to design solutions that last.
            </p>
            <p className="rounded-md border border-dashed border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground">
              Placeholder: add Doreen&apos;s professional background,
              qualifications and areas of expertise here.
            </p>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
