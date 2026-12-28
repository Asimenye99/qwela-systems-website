"use server"

import { services } from "@/lib/site"

export type EnquiryState = {
  status: "idle" | "success" | "error"
  message?: string
  errors?: Partial<Record<"name" | "email" | "organisation" | "service" | "message", string>>
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const allowedServices = new Set([...services.map((s) => s.title), "Not sure yet"])

export async function submitEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const read = (key: string) => {
    const value = formData.get(key)
    return typeof value === "string" ? value.trim() : ""
  }

  if (read("company")) {
    return { status: "success", message: "Thank you. Your enquiry has been received." }
  }

  const name = read("name")
  const email = read("email")
  const organisation = read("organisation")
  const service = read("service")
  const message = read("message")

  const errors: EnquiryState["errors"] = {}
  if (name.length < 2 || name.length > 120) errors.name = "Please enter your full name."
  if (!EMAIL_PATTERN.test(email) || email.length > 200)
    errors.email = "Please enter a valid email address."
  if (organisation.length > 160) errors.organisation = "Please shorten the organisation name."
  if (!allowedServices.has(service)) errors.service = "Please choose an area of interest."
  if (message.length < 10 || message.length > 4000)
    errors.message = "Please tell us a little more (at least 10 characters)."

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors }
  }

  // TODO: deliver enquiries to the Qwela Systems inbox (e.g. via Resend) once a business email is confirmed.

  return {
    status: "success",
    message: `Thank you, ${name}. Your enquiry has been received and we will be in touch.`,
  }
}
