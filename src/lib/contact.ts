import { site } from '../data/site'

export interface Message { name: string; email: string; subject: string; message: string }
export type Errors = Partial<Record<keyof Message, string>>

export function validate(m: Message): Errors {
  const errors: Errors = {}
  if (m.name.trim().length < 2) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.email.trim())) errors.email = 'Enter an email address like name@company.com.'
  if (m.subject.trim().length < 3) errors.subject = 'Add a short subject.'
  if (m.message.trim().length < 10) errors.message = 'Write at least 10 characters.'
  return errors
}

export interface Result { ok: boolean; text: string }

/**
 * Delivery order: form endpoint (VITE_CONTACT_ENDPOINT), then the visitor's mail app,
 * then, if neither is configured, copy the message and say that nothing was sent.
 */
export async function deliver(m: Message): Promise<Result> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT
  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(m),
      })
      if (!response.ok) throw new Error(String(response.status))
      return { ok: true, text: 'Message sent. Thank you for getting in touch.' }
    } catch {
      return { ok: false, text: 'The message was not sent. Check your connection and try again.' }
    }
  }

  const body = `${m.message}\n\nFrom ${m.name} (${m.email})`
  if (site.email) {
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(body)}`
    return { ok: true, text: `Your email app should open with the message ready to send. If it does not, write to ${site.email}.` }
  }

  try {
    await navigator.clipboard.writeText(`Subject: ${m.subject}\n\n${body}`)
    return { ok: false, text: 'Not sent: an email address has not been added to this site yet. Your message has been copied.' }
  } catch {
    return { ok: false, text: 'Not sent: an email address has not been added to this site yet.' }
  }
}
