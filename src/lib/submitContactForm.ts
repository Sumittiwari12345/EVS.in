import { company } from '../data/site'

export type ContactFormData = {
  name: string
  email: string
  phone?: string
  service?: string
  message: string
  urgency?: number
  source?: string
}

type SubmitResult = { ok: true } | { ok: false; error: string }

/** Official inbox — every form submission is delivered here */
export const contactInbox = company.officialEmail

/**
 * Sends the enquiry directly to the company official email via FormSubmit.co.
 * Activate the inbox once: first submission sends a confirmation link to officialEmail.
 */
export async function submitContactForm(data: ContactFormData): Promise<SubmitResult> {
  const endpoint =
    (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ??
    `https://formsubmit.co/ajax/${encodeURIComponent(contactInbox)}`

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone ?? '—',
        service: data.service ?? '—',
        message: data.message,
        urgency: data.urgency != null ? `${data.urgency}/10` : '—',
        source: data.source ?? 'website',
        _replyto: data.email,
        _subject: `[EVS Website] New enquiry from ${data.name}`,
        _template: 'table',
        _captcha: 'false',
      }),
    })

    if (!res.ok) {
      return {
        ok: false,
        error: `Could not send. Please email us directly at ${contactInbox}`,
      }
    }

    const json = (await res.json()) as { success?: string | boolean }
    if (json.success !== 'true' && json.success !== true) {
      return {
        ok: false,
        error: `Could not send. Please email us directly at ${contactInbox}`,
      }
    }

    return { ok: true }
  } catch {
    return {
      ok: false,
      error: `Network error. Email us directly at ${contactInbox}`,
    }
  }
}
