import type { Session } from '@supabase/supabase-js'
import { supabase } from '../../services/supabase'

export interface TotpEnrollment {
  factorId: string
  qrCode: string
  secret: string
}

export interface TotpFactorSummary {
  id: string
  name: string
  status: string
}

export async function listTotpFactors(): Promise<TotpFactorSummary[]> {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { data, error } = await supabase.auth.mfa.listFactors()
  if (error) throw new Error(error.message)

  return (data?.totp ?? []).map((factor) => ({
    id: factor.id,
    name: factor.friendly_name ?? 'Authenticator',
    status: factor.status,
  }))
}

export async function currentAssuranceLevel() {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()
  if (error) throw new Error(error.message)
  return {
    currentLevel: data?.currentLevel ?? 'aal1',
    nextLevel: data?.nextLevel ?? 'aal1',
    methods: data?.currentAuthenticationMethods ?? [],
  }
}

export async function enrollTotp(friendlyName = 'Portfolio admin'): Promise<TotpEnrollment> {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { data, error } = await supabase.auth.mfa.enroll({
    factorType: 'totp',
    friendlyName,
  })
  if (error) throw new Error(error.message)
  if (!data?.id || !data.totp?.qr_code || !data.totp?.secret) {
    throw new Error('Supabase did not return an authenticator QR code.')
  }
  return {
    factorId: data.id,
    qrCode: data.totp.qr_code,
    secret: data.totp.secret,
  }
}

export async function verifyTotpCode(factorId: string, code: string) {
  if (!supabase) throw new Error('Supabase is not configured.')

  const challenge = await supabase.auth.mfa.challenge({ factorId })
  if (challenge.error) throw new Error(challenge.error.message)

  const verify = await supabase.auth.mfa.verify({
    factorId,
    challengeId: challenge.data.id,
    code: code.replace(/\s+/g, ''),
  })
  if (verify.error) throw new Error(verify.error.message)

  return verify.data
}

export async function unenrollTotp(factorId: string) {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { error } = await supabase.auth.mfa.unenroll({ factorId })
  if (error) throw new Error(error.message)
}

export async function getSession(): Promise<Session | null> {
  if (!supabase) return null
  const { data, error } = await supabase.auth.getSession()
  if (error) throw new Error(error.message)
  return data.session
}
