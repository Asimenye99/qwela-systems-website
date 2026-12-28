import Link from "next/link"
import { Logo } from "@/components/logo"
import { navLinks, services, site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-12 lg:px-10">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Logo inverted />
          <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/75">
            A Malawian communications and development consultancy. Strategic
            communication, research, data and digital design for organisations
            that want to connect with people and measure what matters.
          </p>
          <p className="font-serif text-lg italic text-primary-foreground">
            {site.tagline}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-4 lg:col-span-2">
          <h2 className="text-xs font-medium uppercase tracking-widest text-primary-foreground/60">
            Company
          </h2>
          <ul className="flex flex-col gap-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-primary-foreground/85 transition-colors hover:text-primary-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="text-primary-foreground/85 transition-colors hover:text-primary-foreground"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-4 lg:col-span-3">
          <h2 className="text-xs font-medium uppercase tracking-widest text-primary-foreground/60">
            Services
          </h2>
          <ul className="flex flex-col gap-3 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services#${service.slug}`}
                  className="text-primary-foreground/85 transition-colors hover:text-primary-foreground"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-3">
          <h2 className="text-xs font-medium uppercase tracking-widest text-primary-foreground/60">
            Get in touch
          </h2>
          <dl className="flex flex-col gap-3 text-sm">
            <div>
              <dt className="text-primary-foreground/60">Email</dt>
              <dd>
                <a
                  href={site.contact.emailHref}
                  className="text-primary-foreground/85 transition-colors hover:text-primary-foreground"
                >
                  {site.contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-primary-foreground/60">WhatsApp</dt>
              <dd>
                <a
                  href={site.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/85 transition-colors hover:text-primary-foreground"
                >
                  {site.contact.whatsapp}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-primary-foreground/60">Based in</dt>
              <dd className="text-primary-foreground/85">{site.contact.location}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-primary-foreground/60 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>{`\u00A9 ${site.name}. All rights reserved.`}</p>
          <p>{site.registered}</p>
        </div>
      </div>
    </footer>
  )
}
