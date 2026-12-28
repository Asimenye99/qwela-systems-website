"use client"

import { useActionState } from "react"
import { ArrowRight } from "lucide-react"
import { submitEnquiry, type EnquiryState } from "@/app/contact/actions"
import { services } from "@/lib/site"

const initialState: EnquiryState = { status: "idle" }

const inputClass =
  "w-full rounded-md border border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/30 aria-[invalid=true]:border-destructive"

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string
  label: string
  error?: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState)

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col gap-4 rounded-md border border-accent bg-card p-8">
        <p className="font-serif text-3xl tracking-tight text-foreground">Message received.</p>
        <p className="leading-relaxed text-muted-foreground">{state.message}</p>
      </div>
    )
  }

  const errors = state.errors ?? {}
  const describedBy = (key: keyof typeof errors) => (errors[key] ? `${key}-error` : undefined)

  return (
    <form action={formAction} className="flex flex-col gap-6" noValidate>
      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-md border border-destructive/30 bg-card p-4 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <div className="hidden" aria-hidden>
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={inputClass}
          />
        </Field>
        <Field id="email" label="Email address" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field id="organisation" label="Organisation" optional error={errors.organisation}>
          <input
            id="organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            maxLength={160}
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={describedBy("organisation")}
            className={inputClass}
          />
        </Field>
        <Field id="service" label="Area of interest" error={errors.service}>
          <select
            id="service"
            name="service"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.service)}
            aria-describedby={describedBy("service")}
            className={inputClass}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </Field>
      </div>

      <Field id="message" label="How can we help?" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          maxLength={4000}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
          className={`${inputClass} resize-y leading-relaxed`}
          placeholder="Tell us about your organisation, your goals and any timelines."
        />
      </Field>

      <div>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-medium tracking-wide text-primary-foreground transition-colors hover:bg-accent disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {pending ? "Sending..." : "Send enquiry"}
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>
    </form>
  )
}
