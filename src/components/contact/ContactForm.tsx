import { useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from 'lucide-react'
import type { ContactPayload } from '../../types'
import { isEmail } from '../../lib/utils'
import { CONTACT_LIMITS, sendContactMessage } from '../../services/contact'
import { isSupabaseConfigured } from '../../services/supabase'
import { CONTACT_EMAIL } from '../../data/config'
import { Button, buttonStyles } from '../common/Button'

type Status =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'success'; message: string; mailtoUrl: string; gmailUrl: string; mode: 'supabase' | 'mailto' }
  | { state: 'error'; message: string; mailtoUrl?: string; gmailUrl?: string }

type Errors = Partial<Record<keyof ContactPayload, string>>

const initial: ContactPayload = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

const MIN_FILL_TIME_MS = 2500

function validate(values: ContactPayload): Errors {
  const errors: Errors = {}
  const fullName = values.fullName.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name.'
  } else if (fullName.length > CONTACT_LIMITS.fullName) {
    errors.fullName = `Please keep your name under ${CONTACT_LIMITS.fullName} characters.`
  }
  if (!isEmail(email) || email.length > CONTACT_LIMITS.email) {
    errors.email = 'Enter a valid email address, for example name@company.com.'
  }
  if (subject.length < 3) {
    errors.subject = 'Add a short subject (at least 3 characters).'
  } else if (subject.length > CONTACT_LIMITS.subject) {
    errors.subject = `Please keep the subject under ${CONTACT_LIMITS.subject} characters.`
  }
  if (message.length < CONTACT_LIMITS.messageMin) {
    errors.message = 'Please write at least 20 characters so the message is actionable.'
  } else if (message.length > CONTACT_LIMITS.message) {
    errors.message = `Please keep the message under ${CONTACT_LIMITS.message} characters.`
  }
  return errors
}

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  // Hidden honeypot field; real visitors never see or fill it.
  const [website, setWebsite] = useState('')
  // Bots typically submit instantly; humans take a few seconds to write.
  const [startedAt, setStartedAt] = useState(() => Date.now())

  const update = (field: keyof ContactPayload, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
    if (status.state === 'error') setStatus({ state: 'idle' })
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (website.trim().length > 0 || Date.now() - startedAt < MIN_FILL_TIME_MS) {
      setStatus({
        state: 'error',
        message: 'Please take a moment to review your message, then try sending again.',
      })
      return
    }

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0]
      document.getElementById(`contact-${firstField}`)?.focus()
      return
    }

    setStatus({ state: 'submitting' })

    try {
      const result = await sendContactMessage(values)
      setStatus({
        state: 'success',
        message: result.message,
        mailtoUrl: result.mailtoUrl,
        gmailUrl: result.gmailUrl,
        mode: result.mode,
      })
      setValues(initial)
      setWebsite('')
      setStartedAt(Date.now())

      if (result.mode === 'mailto') {
        window.setTimeout(() => {
          window.location.href = result.mailtoUrl
        }, 700)
      }
    } catch (error) {
      setStatus({
        state: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'The message could not be sent. Please email directly instead.',
        mailtoUrl: `mailto:${CONTACT_EMAIL}`,
      })
    }
  }

  return (
    <div className="glass rounded-[10px] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow mb-2">Send a message</p>
          <h2 className="font-display text-xl font-bold text-ink">Start a conversation</h2>
        </div>
        <span className="hidden rounded-full border border-line/25 px-2.5 py-1 text-[9px] uppercase tracking-[0.12em] text-muted sm:block">
          {isSupabaseConfigured ? 'Direct delivery' : 'Email fallback'}
        </span>
      </div>

      {!isSupabaseConfigured ? (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-line/25 bg-page/30 px-3.5 py-3">
          <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
          <p className="text-[10px] leading-5 text-muted">
            This form is not connected to an email service yet. Submitting opens your
            email app with the message pre-filled — nothing is sent silently. To enable
            direct delivery, configure Supabase (see the README).
          </p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="relative mt-5 space-y-4">
        <div
          className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
          aria-hidden="true"
        >
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-fullName"
              className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"
            >
              Full Name <span className="text-magenta">*</span>
            </label>
            <input
              id="contact-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              value={values.fullName}
              onChange={(event) => update('fullName', event.target.value)}
              maxLength={CONTACT_LIMITS.fullName}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'error-fullName' : undefined}
              placeholder="Your name"
              className="field"
            />
            {errors.fullName ? (
              <p id="error-fullName" className="mt-1.5 text-[10px] text-red-400">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"
            >
              Email Address <span className="text-magenta">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => update('email', event.target.value)}
              maxLength={CONTACT_LIMITS.email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'error-email' : undefined}
              placeholder="name@company.com"
              className="field"
            />
            {errors.email ? (
              <p id="error-email" className="mt-1.5 text-[10px] text-red-400">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"
          >
            Subject <span className="text-magenta">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={(event) => update('subject', event.target.value)}
            maxLength={CONTACT_LIMITS.subject}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'error-subject' : undefined}
            placeholder="What is this about?"
            className="field"
          />
          {errors.subject ? (
            <p id="error-subject" className="mt-1.5 text-[10px] text-red-400">
              {errors.subject}
            </p>
          ) : null}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="contact-message"
              className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"
            >
              Message <span className="text-magenta">*</span>
            </label>
            <span className="text-[9px] text-muted/50">
              {values.message.length} / {CONTACT_LIMITS.message} chars
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(event) => update('message', event.target.value)}
            maxLength={CONTACT_LIMITS.message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'error-message' : undefined}
            placeholder="Tell me about the opportunity, research topic or question…"
            className="field resize-y"
          />
          {errors.message ? (
            <p id="error-message" className="mt-1.5 text-[10px] text-red-400">
              {errors.message}
            </p>
          ) : null}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={status.state === 'submitting'}
        >
          {status.state === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Preparing message…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Message
            </>
          )}
        </Button>

        <p className="text-center text-[9px] leading-4 text-muted/55">
          Your details are used only to reply to this message. No marketing, no third-party
          sharing.
        </p>
      </form>

      <div aria-live="polite" aria-atomic="true">
        {status.state === 'success' ? (
          <div className="mt-4 rounded-[10px] border border-violet/40 bg-violet/10 p-4">
            <p className="flex items-center gap-2 text-[12px] font-semibold text-violet">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {status.mode === 'supabase' ? 'Message sent' : 'Message prepared'}
            </p>
            <p className="mt-1.5 text-[11px] leading-5 text-muted">
              {status.message}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={status.mailtoUrl} className={buttonStyles('ghost', 'sm')}>
                Open email app
              </a>
              <a
                href={status.gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles('ghost', 'sm')}
              >
                Open Gmail
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : null}

        {status.state === 'error' ? (
          <div className="mt-4 rounded-[10px] border border-accent/40 bg-accent/10 p-4">
            <p className="flex items-center gap-2 text-[12px] font-semibold text-accent">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              Message not delivered
            </p>
            <p className="mt-1.5 text-[11px] leading-5 text-muted">{status.message}</p>
            {status.mailtoUrl ? (
              <a href={status.mailtoUrl} className={buttonStyles('ghost', 'sm', 'mt-3')}>
                Email directly instead
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}
