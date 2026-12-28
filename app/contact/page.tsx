import type { Metadata } from "next"
import { Mail, MapPin, MessageCircle } from "lucide-react"
import { site } from "@/lib/site"
import { Container, Eyebrow } from "@/components/ui"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Qwela Systems to discuss communication, engagement, research or capacity building support.",
}

const channels = [
  { icon: Mail, label: "Email", value: site.contact.email, href: site.contact.emailHref },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: site.contact.whatsapp,
    href: site.contact.whatsappHref,
  },
  { icon: MapPin, label: "Based in", value: site.contact.location, href: undefined },
]

export default function ContactPage() {
  return (
    <section aria-labelledby="contact-heading">
      <Container className="grid gap-16 py-16 md:py-24 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <div className="flex flex-col gap-6">
            <div className="animate-rise">
              <Eyebrow>Contact</Eyebrow>
            </div>
            <h1
              id="contact-heading"
              className="animate-rise text-balance font-serif text-5xl leading-[1.05] tracking-tight text-foreground md:text-6xl"
              style={{ animationDelay: "80ms" }}
            >
              {"Let's start with a conversation."}
            </h1>
            <p
              className="animate-rise text-pretty text-lg leading-relaxed text-muted-foreground"
              style={{ animationDelay: "160ms" }}
            >
              Whether you have a clear brief or an early idea, tell us what you
              are working towards. We will respond to discuss how we can help.
            </p>
          </div>

          <ul className="flex flex-col border-t border-border">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4 border-b border-border py-5">
                <Icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="font-medium text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-foreground">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-md border border-border bg-muted p-6 md:p-10 lg:col-span-7">
          <h2 className="mb-8 font-serif text-3xl tracking-tight text-foreground">
            Send an enquiry
          </h2>
          <ContactForm />
        </div>
      </Container>
    </section>
  )
}
