import type { ContactPayload } from '../types'
import { buildMailto, gmailCompose, isEmail } from '../lib/utils'
import { CONTACT_EMAIL } from '../data/config'
import { isSupabaseConfigured, supabase } from './supabase'

export interface ContactResult {
  mode: 'supabase' | 'mailto'
  message: string
  mailtoUrl: string
  gmailUrl: string
}

export const CONTACT_LIMITS = {
  fullName: 120,
  email: 254,
  subject: 160,
  messageMin: 20,
  message: 5000,
} as const

/** Minimum time (ms) between accepted submissions from the same browser. */
export const CONTACT_COOLDOWN_MS = 60_000

const COOLDOWN_KEY = 'sk-contact-last-sent'

function readLastSent(): number {
  try {
    const raw = window.localStorage.getItem(COOLDOWN_KEY)
    const value = raw ? Number(raw) : 0
    return Number.isFinite(value) ? value : 0
  } catch {
    return 0
  }
}

function markSent() {
  try {
    window.localStorage.setItem(COOLDOWN_KEY, String(Date.now()))
  } catch {
    // Storage can be blocked in private mode; the server-side limits still apply.
  }
}

export function getContactCooldownRemaining(): number {
  const elapsed = Date.now() - readLastSent()
  return elapsed < CONTACT_COOLDOWN_MS ? Math.ceil((CONTACT_COOLDOWN_MS - elapsed) / 1000) : 0
}

/** Trim and cap every field so no oversized payload reaches the database. */
export function normalizeContactPayload(payload: ContactPayload): ContactPayload {
  return {
    fullName: payload.fullName.trim().slice(0, CONTACT_LIMITS.fullName),
    email: payload.email.trim().toLowerCase().slice(0, CONTACT_LIMITS.email),
    subject: payload.subject.trim().slice(0, CONTACT_LIMITS.subject),
    message: payload.message.trim().slice(0, CONTACT_LIMITS.message),
  }
}

function assertValidPayload(payload: ContactPayload) {
  if (payload.fullName.length < 2) throw new Error('Please enter your full name.')
  if (!isEmail(payload.email)) throw new Error('Please enter a valid email address.')
  if (payload.subject.length < 3) throw new Error('Please add a short subject.')
  if (payload.message.length < CONTACT_LIMITS.messageMin) {
    throw new Error('Please write a slightly longer message (at least 20 characters).')
  }
}

/**
 * Contact delivery.
 *
 * Supabase configured  -> insert into `contact_messages` (RLS permits inserts).
 * No Supabase           -> return a mailto fallback and explain the limitation.
 */
export async function sendContactMessage(input: ContactPayload): Promise<ContactResult> {
  const cooldownSeconds = getContactCooldownRemaining()
  if (cooldownSeconds > 0) {
    throw new Error(
      `A message was just prepared from this browser. Please wait ${cooldownSeconds}s before sending another.`,
    )
  }

  const payload = normalizeContactPayload(input)
  assertValidPayload(payload)

  const subject = `Portfolio enquiry — ${payload.subject}`
  const body = [
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    '',
    payload.message,
  ].join('\n')

  const mailtoUrl = buildMailto({ to: CONTACT_EMAIL, subject, body })
  const gmailUrl = gmailCompose({ to: CONTACT_EMAIL, subject, body })

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('contact_messages').insert({
      full_name: payload.fullName,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
      is_read: false,
    })

    if (error) {
      console.error('contact_messages insert failed:', error.message)
      throw new Error(
        'The message could not be delivered. Your email app has been prepared as a fallback.',
      )
    }

    markSent()
    return {
      mode: 'supabase',
      message:
        'Message sent successfully. I will reply to the email address you provided.',
      mailtoUrl,
      gmailUrl,
    }
  }

  markSent()
  return {
    mode: 'mailto',
    message:
      'Direct delivery is not connected yet, so your email app has been prepared with this message. Press Send there to deliver it.',
    mailtoUrl,
    gmailUrl,
  }
}
