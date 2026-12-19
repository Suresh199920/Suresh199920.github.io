import type { ContactPayload } from '../types'
import { buildMailto, gmailCompose } from '../lib/utils'
import { CONTACT_EMAIL } from '../data/config'
import { isSupabaseConfigured, supabase } from './supabase'

export interface ContactResult {
  mode: 'supabase' | 'mailto'
  message: string
  mailtoUrl: string
  gmailUrl: string
}

/**
 * Contact delivery.
 *
 * Supabase configured  -> insert into `contact_messages` (RLS permits inserts).
 * No Supabase           -> return a mailto fallback and explain the limitation.
 */
export async function sendContactMessage(payload: ContactPayload): Promise<ContactResult> {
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
    })

    if (error) {
      throw new Error(
        `The message could not be delivered (${error.message}). Your email app has been prepared as a fallback.`,
      )
    }

    return {
      mode: 'supabase',
      message:
        'Message sent successfully. I will reply to the email address you provided.',
      mailtoUrl,
      gmailUrl,
    }
  }

  return {
    mode: 'mailto',
    message:
      'Direct delivery is not connected yet, so your email app has been prepared with this message. Press Send there to deliver it.',
    mailtoUrl,
    gmailUrl,
  }
}
