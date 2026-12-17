import { useState, type FormEvent } from 'react'
import { deliver, validate, type Errors, type Message, type Result } from '../../lib/contact'
import { Icon } from '../ui/Icon'
import { SocialLinks } from '../ui/SocialLinks'

export const emptyMessage: Message = { name: '', email: '', subject: '', message: '' }
const fields = [
  { key: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { key: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { key: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
  { key: 'message', label: 'Message', type: 'textarea', autoComplete: 'off' },
] as const

export function Contact({ values, onChange }: { values: Message; onChange: (next: Message) => void }) {
  const [errors, setErrors] = useState<Errors>({})
  const [result, setResult] = useState<Result | null>(null)
  const [sending, setSending] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    setResult(null)
    const first = Object.keys(found)[0]
    if (first) return document.getElementById(`contact-${first}`)?.focus()
    setSending(true)
    const outcome = await deliver(values)
    setSending(false)
    setResult(outcome)
    if (outcome.ok && import.meta.env.VITE_CONTACT_ENDPOINT) onChange(emptyMessage)
  }

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="section relative overflow-hidden bg-charcoal outline-none">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(45rem_30rem_at_0%_100%,rgb(139_108_240/0.16),transparent_70%)]" />
      <div className="shell relative grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="contact-title" className="text-4xl leading-[1.05] tracking-[-0.035em] sm:text-6xl">Have a project in mind? Let's build something meaningful.</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">Tell me about the role or project, your timeline and how to reach you.</p>
          <SocialLinks className="mt-8" />
        </div>
        <form noValidate onSubmit={submit} className="space-y-5 rounded-3xl border border-white/10 bg-raised p-5 sm:p-8">
          {fields.map((field) => {
            const id = `contact-${field.key}`
            const error = errors[field.key]
            const shared = {
              id,
              name: field.key,
              value: values[field.key],
              required: true,
              autoComplete: field.autoComplete,
              className: 'field',
              'aria-invalid': Boolean(error),
              'aria-describedby': error ? `${id}-error` : undefined,
              onChange: (e: { target: { value: string } }) => {
                onChange({ ...values, [field.key]: e.target.value })
                setErrors({ ...errors, [field.key]: undefined })
                setResult(null)
              },
            }
            return (
              <div key={field.key}>
                <label htmlFor={id} className="mb-2 block text-sm font-medium">{field.label}</label>
                {field.type === 'textarea' ? <textarea rows={5} {...shared} /> : <input type={field.type} {...shared} />}
                {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-rose">{error}</p>}
              </div>
            )
          })}
          <button type="submit" disabled={sending} className="btn btn-primary w-full disabled:opacity-60">
            {sending ? 'Sending…' : 'Send message'} <Icon name="mail" />
          </button>
          <p role="status" className={`text-sm leading-relaxed empty:hidden ${result?.ok ? 'text-lilac' : 'text-rose'}`}>{result?.text}</p>
        </form>
      </div>
    </section>
  )
}
