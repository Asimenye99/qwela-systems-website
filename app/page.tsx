import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { audiences, services, site } from "@/lib/site"
import { ButtonLink, Container, Eyebrow, SectionHeading, TextLink } from "@/components/ui"
import { Reveal } from "@/components/reveal"
import { StagesTimeline } from "@/components/stages-timeline"
import { CtaBand } from "@/components/page-intro"

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Positioning />
      <ServicesOverview />
      <ApproachOverview />
      <AudiencesOverview />
      <ImpactOverview />
      <CtaBand />
    </>
  )
}

function HomeHero() {
  return (
    <section aria-labelledby="hero-heading" className="relative">
      <Container className="grid gap-12 pt-14 pb-16 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="flex flex-col justify-center gap-8 lg:col-span-6">
          <div className="animate-rise">
            <Eyebrow>Communications and development consultancy, Malawi</Eyebrow>
          </div>
          <h1
            id="hero-heading"
            className="animate-rise text-balance font-serif text-5xl leading-[1.02] tracking-tight text-foreground md:text-7xl"
            style={{ animationDelay: "100ms" }}
          >
            Ideas that connect.{" "}
            <span className="text-brand-gradient">Solutions that create impact.</span>
          </h1>
          <p
            className="animate-rise max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "200ms" }}
          >
            Qwela Systems brings together strategic communication, research,
            data and digital design to help organisations communicate
            effectively, engage communities and measure the difference they
            make.
          </p>
          <div
            className="animate-rise flex flex-wrap items-center gap-8"
            style={{ animationDelay: "300ms" }}
          >
            <ButtonLink href="/contact">Work With Us</ButtonLink>
            <TextLink href="/services">Explore Our Services</TextLink>
          </div>
        </div>

        <figure
          className="animate-rise flex flex-col gap-3 lg:col-span-6"
          style={{ animationDelay: "250ms" }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-md md:aspect-[16/11] lg:aspect-[4/5]">
            <Image
              src="/images/hero-community.png"
              alt="A facilitator speaking with community members gathered on benches beneath a large tree in a Malawian village"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <span>Listening comes first</span>
            <span>{site.tagline}</span>
          </figcaption>
        </figure>
      </Container>
      <div aria-hidden className="h-px w-full animate-draw bg-accent" />
    </section>
  )
}

function Positioning() {
  return (
    <section aria-labelledby="positioning-heading">
      <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>Who we are</Eyebrow>
        </div>
        <Reveal className="flex flex-col gap-8 lg:col-span-8">
          <h2
            id="positioning-heading"
            className="text-balance font-serif text-3xl leading-snug tracking-tight text-foreground md:text-4xl"
          >
            {
              "We help organisations say the right thing, to the right people, in the right way, and then prove that it worked."
            }
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Founded by Doreen Ndovi and registered in Malawi in July 2024,
              Qwela Systems is a consultancy built for the realities of
              development work: diverse audiences, limited resources and the
              need to show results.
            </p>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              We combine communication craft with research discipline, so that
              every campaign, consultation and training is informed by evidence
              and designed to be measured.
            </p>
          </div>
          <div>
            <TextLink href="/about">About Qwela Systems</TextLink>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function ServicesOverview() {
  return (
    <section aria-labelledby="services-heading" className="border-t border-border bg-card">
      <Container className="flex flex-col gap-14 py-20 md:py-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="services-heading"
            eyebrow="What we do"
            title="Five disciplines, one connected practice."
            intro="Each service stands on its own, and each is stronger alongside the others."
          />
          <TextLink href="/services">All services</TextLink>
        </div>
        <ul className="flex flex-col border-t border-border">
          {services.map((service, i) => (
            <li key={service.slug}>
              <Reveal delay={i * 60}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group grid gap-3 border-b border-border py-8 transition-colors md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <h3 className="font-serif text-2xl tracking-tight text-foreground transition-colors group-hover:text-accent md:col-span-5 md:text-3xl">
                    {service.title}
                  </h3>
                  <p className="text-pretty leading-relaxed text-muted-foreground md:col-span-6">
                    {service.summary}
                  </p>
                  <ArrowUpRight
                    className="hidden size-5 justify-self-end text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent md:col-span-1 md:block"
                    aria-hidden
                  />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function ApproachOverview() {
  return (
    <section aria-labelledby="approach-heading" className="bg-primary text-primary-foreground">
      <Container className="flex flex-col gap-16 py-20 md:py-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="approach-heading"
            eyebrow="Our approach"
            title="A method that begins with listening."
            intro="Every engagement follows five stages, so that what we deliver is grounded in context and accountable to results."
            inverted
          />
          <TextLink href="/approach" inverted>
            See how we work
          </TextLink>
        </div>
        <StagesTimeline inverted />
      </Container>
    </section>
  )
}

function AudiencesOverview() {
  return (
    <section aria-labelledby="audiences-heading">
      <Container className="grid gap-14 py-20 md:py-28 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <SectionHeading
            id="audiences-heading"
            eyebrow="Who we serve"
            title="Built for organisations working for people."
            intro="From growing businesses to national institutions, we adapt our work to each organisation's scale, audience and mandate."
          />
          <div>
            <TextLink href="/who-we-serve">Who we work with</TextLink>
          </div>
          <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-md">
            <Image
              src="/images/field-research.png"
              alt="A field researcher with a tablet interviewing a woman outside her home"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <ul className="flex flex-col border-t border-border lg:col-span-6 lg:col-start-7">
          {audiences.map((audience, i) => (
            <li key={audience.title} className="border-b border-border py-6">
              <Reveal delay={i * 50} className="flex flex-col gap-2">
                <h3 className="font-serif text-2xl tracking-tight text-foreground">
                  {audience.title}
                </h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                  {audience.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function ImpactOverview() {
  return (
    <section aria-labelledby="impact-heading" className="border-t border-border bg-muted">
      <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-md lg:col-span-6">
          <Image
            src="/images/impact-school.png"
            alt="Secondary school students in uniform walking along a path toward their school"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <Reveal className="flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
          <SectionHeading
            id="impact-heading"
            eyebrow="Impact"
            title="Aligned with Malawi 2063 and the Global Goals."
            intro="Our services are designed to contribute to Malawi's long-term national vision and to the Sustainable Development Goals, with measurement built into every assignment."
          />
          <div>
            <TextLink href="/impact">Our impact alignment</TextLink>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
