import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Session } from '@supabase/supabase-js'
import { isSupabaseConfigured, supabase } from '../services/supabase'
import {
  checkAdminAccess,
  checkMfaAccess,
  errorMessage,
  redeemRecoveryCode as redeemRecoveryCodeRpc,
  safeLogAudit,
} from './services'
import {
  currentAssuranceLevel,
  enrollTotp,
  getSession,
  listTotpFactors,
  unenrollTotp,
  verifyTotpCode,
  type TotpEnrollment,
  type TotpFactorSummary,
} from './auth/mfa'
import { normalizeRecoveryCode } from './auth/recovery'
import {
  clearLocalSession,
  createLocalSession,
  isLocalAdminMode,
  loadLocalSession,
  localAdminEmail,
  localAdminPassword,
  saveLocalSession,
} from '../lib/localStudio'

export type AdminAuthStage =
  | 'checking'
  | 'signed_out'
  | 'email_otp'
  | 'totp_enroll'
  | 'totp_verify'
  | 'authenticated'
  | 'unauthorized'

interface AdminAuthValue {
  ready: boolean
  stage: AdminAuthStage
  session: Session | null
  isAdmin: boolean
  accessError: string | null
  otpSentAt: number
  enrollment: TotpEnrollment | null
  factors: TotpFactorSummary[]
  signIn: (email: string, password: string) => Promise<void>
  requestEmailOtp: () => Promise<void>
  verifyEmailOtp: (token: string) => Promise<void>
  startTotpEnrollment: () => Promise<TotpEnrollment>
  confirmTotpEnrollment: (code: string) => Promise<void>
  verifyTotp: (code: string) => Promise<void>
  redeemRecoveryCode: (code: string) => Promise<void>
  signOut: () => Promise<void>
  refreshAccess: () => Promise<void>
}

const AdminAuthContext = createContext<AdminAuthValue | null>(null)

const NOT_ADMIN_MESSAGE =
  'This account is not an administrator. Add its user id to public.admin_users (see supabase/schema.sql) and try again.'

const OTP_TTL_MS = 15 * 60 * 1000
const OTP_COOLDOWN_MS = 60 * 1000
const INACTIVITY_MS = 30 * 60 * 1000

function otpKey(userId: string) {
  return `portfolio:admin-otp:${userId}`
}

function markOtpVerified(userId: string) {
  try {
    window.sessionStorage.setItem(otpKey(userId), String(Date.now()))
  } catch {
    /* private mode — the current page state still carries the verification */
  }
}

function hasFreshOtp(userId: string) {
  try {
    const raw = window.sessionStorage.getItem(otpKey(userId))
    if (!raw) return false
    return Date.now() - Number(raw) < OTP_TTL_MS
  } catch {
    return false
  }
}

function clearOtp(userId: string | null | undefined) {
  if (!userId) return
  try {
    window.sessionStorage.removeItem(otpKey(userId))
  } catch {
    /* no-op */
  }
}

async function sendEmailOtp(email: string) {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false },
  })
  if (error) throw new Error(error.message)
}

async function confirmServerMfa() {
  try {
    return await checkMfaAccess()
  } catch {
    const level = await currentAssuranceLevel()
    return level.currentLevel === 'aal2'
  }
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [stage, setStage] = useState<AdminAuthStage>('checking')
  const [session, setSession] = useState<Session | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [accessError, setAccessError] = useState<string | null>(null)
  const [otpSentAt, setOtpSentAt] = useState(0)
  const [enrollment, setEnrollment] = useState<TotpEnrollment | null>(null)
  const [factors, setFactors] = useState<TotpFactorSummary[]>([])

  const resolveStage = useCallback(
    async (nextSession: Session | null, options?: { otpVerified?: boolean }) => {
      setSession(nextSession)

      if (!nextSession) {
        setIsAdmin(false)
        setAccessError(null)
        setStage('signed_out')
        setEnrollment(null)
        setFactors([])
        setReady(true)
        return
      }

      try {
        const admin = await checkAdminAccess(nextSession.user.id)
        setIsAdmin(admin)

        if (!admin) {
          setAccessError(NOT_ADMIN_MESSAGE)
          setStage('unauthorized')
          setReady(true)
          return
        }

        setAccessError(null)

        if (await confirmServerMfa()) {
          setStage('authenticated')
          setReady(true)
          return
        }

        const emailVerified =
          options?.otpVerified === true || hasFreshOtp(nextSession.user.id)

        const totpFactors = await listTotpFactors().catch(() => [])
        setFactors(totpFactors)

        if (!emailVerified) {
          setStage('email_otp')
        } else if (totpFactors.some((factor) => factor.status === 'verified')) {
          setStage('totp_verify')
        } else {
          setStage('totp_enroll')
        }
      } catch (error) {
        setAccessError(errorMessage(error))
        setStage('unauthorized')
      } finally {
        setReady(true)
      }
    },
    [],
  )

  useEffect(() => {
    if (isLocalAdminMode) {
      const localSession = loadLocalSession()
      if (localSession) {
        setSession(localSession)
        setIsAdmin(true)
        setStage('authenticated')
      } else {
        setStage('signed_out')
      }
      setReady(true)
      return
    }

    if (!isSupabaseConfigured || !supabase) {
      setReady(true)
      setStage('signed_out')
      return
    }

    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      void resolveStage(data.session)
    })

    const { data: subscription } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!active) return
      if (event === 'SIGNED_OUT') {
        setSession(null)
        setIsAdmin(false)
        setAccessError(null)
        setEnrollment(null)
        setFactors([])
        setStage('signed_out')
        setReady(true)
      } else if (event === 'TOKEN_REFRESHED') {
        setSession(nextSession)
      }
    })

    return () => {
      active = false
      subscription.subscription.unsubscribe()
    }
  }, [resolveStage])

  const signIn = useCallback(async (email: string, password: string) => {
    setAccessError(null)
    setEnrollment(null)
    setOtpSentAt(0)

    if (isLocalAdminMode) {
      const expectedPassword = localAdminPassword()
      if (!expectedPassword) {
        throw new Error(
          'Local studio is not configured. Set VITE_LOCAL_ADMIN_PASSWORD in .env.local and restart the dev server.',
        )
      }
      const expectedEmail = localAdminEmail()
      if (
        email.trim().toLowerCase() !== expectedEmail.toLowerCase() ||
        password !== expectedPassword
      ) {
        throw new Error('Incorrect email or password.')
      }
      const localSession = createLocalSession(expectedEmail)
      saveLocalSession(expectedEmail)
      setSession(localSession)
      setIsAdmin(true)
      setReady(true)
      setStage('authenticated')
      return
    }

    if (!supabase) throw new Error('Supabase is not configured.')

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    if (error) throw new Error(error.message)
    if (!data.user || !data.session) throw new Error('Sign-in did not return a session.')

    let admin = false
    try {
      admin = await checkAdminAccess(data.user.id)
    } catch (adminError) {
      await supabase.auth.signOut()
      throw new Error(errorMessage(adminError))
    }

    if (!admin) {
      await supabase.auth.signOut()
      throw new Error(NOT_ADMIN_MESSAGE)
    }

    clearOtp(data.user.id)
    setSession(data.session)
    setIsAdmin(true)
    setReady(true)
    setStage('email_otp')

    try {
      await sendEmailOtp(data.user.email ?? email.trim())
      setOtpSentAt(Date.now())
      await safeLogAudit('password_sign_in', {})
    } catch (otpError) {
      setAccessError(errorMessage(otpError))
    }
  }, [])

  const requestEmailOtp = useCallback(async () => {
    const email = session?.user.email
    if (!email) throw new Error('No signed-in email address. Sign in again.')
    if (otpSentAt && Date.now() - otpSentAt < OTP_COOLDOWN_MS) {
      const wait = Math.ceil((OTP_COOLDOWN_MS - (Date.now() - otpSentAt)) / 1000)
      throw new Error(`Wait ${wait}s before requesting another code.`)
    }
    await sendEmailOtp(email)
    setOtpSentAt(Date.now())
    await safeLogAudit('email_otp_requested', {})
  }, [otpSentAt, session])

  const verifyEmailOtp = useCallback(
    async (token: string) => {
      if (!supabase) throw new Error('Supabase is not configured.')
      const email = session?.user.email
      if (!email) throw new Error('No signed-in email address. Sign in again.')

      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: token.replace(/\s+/g, ''),
        type: 'email',
      })
      if (error) {
        await safeLogAudit('email_otp_failed', {})
        throw new Error(error.message)
      }
      if (!data.session || !data.user) {
        throw new Error('The code was accepted but no session was returned. Sign in again.')
      }

      markOtpVerified(data.user.id)
      setOtpSentAt(0)
      setSession(data.session)
      await safeLogAudit('email_otp_verified', {})
      await resolveStage(data.session, { otpVerified: true })
    },
    [resolveStage, session],
  )

  const startTotpEnrollment = useCallback(async () => {
    const existing = await listTotpFactors().catch(() => [])
    for (const factor of existing) {
      if (factor.status !== 'verified') {
        await unenrollTotp(factor.id).catch(() => undefined)
      }
    }

    const result = await enrollTotp('Portfolio admin')
    setEnrollment(result)
    return result
  }, [])

  const confirmTotpEnrollment = useCallback(
    async (code: string) => {
      if (!enrollment) throw new Error('Start the authenticator setup first.')

      await verifyTotpCode(enrollment.factorId, code)
      if (!(await confirmServerMfa())) {
        throw new Error(
          'The code was accepted, but the session did not reach the MFA level. Sign in again and retry.',
        )
      }

      await safeLogAudit('mfa_enrolled', { factorId: enrollment.factorId })
      setEnrollment(null)
      setFactors(await listTotpFactors().catch(() => []))
      setStage('authenticated')
    },
    [enrollment],
  )

  const verifyTotp = useCallback(async (code: string) => {
    const verified = (await listTotpFactors()).find(
      (factor) => factor.status === 'verified',
    )
    if (!verified) {
      setStage('totp_enroll')
      throw new Error('No authenticator is enrolled. Set one up to continue.')
    }

    try {
      await verifyTotpCode(verified.id, code)
    } catch (verifyError) {
      await safeLogAudit('mfa_failed', { factorId: verified.id })
      throw verifyError
    }
    if (!(await confirmServerMfa())) {
      throw new Error(
        'The code was verified, but the server did not confirm MFA access. Sign in again.',
      )
    }

    await safeLogAudit('mfa_verified', { factorId: verified.id })
    setStage('authenticated')
  }, [])

  const redeemRecoveryCode = useCallback(async (code: string) => {
    const accepted = await redeemRecoveryCodeRpc(normalizeRecoveryCode(code))
    if (!accepted) throw new Error('That recovery code is invalid or has already been used.')

    const nextSession = await getSession()
    setSession(nextSession)
    if (!(await confirmServerMfa())) {
      throw new Error('The recovery code was accepted, but access could not be confirmed.')
    }

    setStage('authenticated')
  }, [])

  const signOut = useCallback(async () => {
    const userId = session?.user.id
    if (isLocalAdminMode) {
      clearLocalSession()
    } else if (supabase) {
      await safeLogAudit('signed_out', {})
      await supabase.auth.signOut()
    }
    clearOtp(userId)
    setSession(null)
    setIsAdmin(false)
    setAccessError(null)
    setEnrollment(null)
    setFactors([])
    setOtpSentAt(0)
    setStage('signed_out')
  }, [session])

  const refreshAccess = useCallback(async () => {
    if (isLocalAdminMode) {
      const localSession = loadLocalSession()
      setSession(localSession)
      setIsAdmin(Boolean(localSession))
      setStage(localSession ? 'authenticated' : 'signed_out')
      return
    }
    const nextSession = await getSession()
    await resolveStage(nextSession)
  }, [resolveStage])

  /**
   * Inactivity timeout. Supabase keeps refreshing the JWT while a tab is open,
   * so an idle admin tab would otherwise stay privileged indefinitely. Thirty
   * minutes without mouse, keyboard, touch or scroll input signs the session
   * out and records the reason in the audit log.
   */
  useEffect(() => {
    if (stage !== 'authenticated' || !supabase) return

    let lastActivity = Date.now()
    const bump = () => {
      lastActivity = Date.now()
    }
    const events: Array<keyof WindowEventMap> = [
      'mousemove',
      'keydown',
      'click',
      'touchstart',
      'scroll',
    ]
    events.forEach((event) => window.addEventListener(event, bump, { passive: true }))

    const interval = window.setInterval(() => {
      if (Date.now() - lastActivity < INACTIVITY_MS) return
      window.clearInterval(interval)
      void safeLogAudit('signed_out_inactivity', {}).finally(() => {
        void supabase?.auth.signOut()
      })
    }, 60_000)

    return () => {
      events.forEach((event) => window.removeEventListener(event, bump))
      window.clearInterval(interval)
    }
  }, [stage])

  const value = useMemo<AdminAuthValue>(
    () => ({
      ready,
      stage,
      session,
      isAdmin,
      accessError,
      otpSentAt,
      enrollment,
      factors,
      signIn,
      requestEmailOtp,
      verifyEmailOtp,
      startTotpEnrollment,
      confirmTotpEnrollment,
      verifyTotp,
      redeemRecoveryCode,
      signOut,
      refreshAccess,
    }),
    [
      ready,
      stage,
      session,
      isAdmin,
      accessError,
      otpSentAt,
      enrollment,
      factors,
      signIn,
      requestEmailOtp,
      verifyEmailOtp,
      startTotpEnrollment,
      confirmTotpEnrollment,
      verifyTotp,
      redeemRecoveryCode,
      signOut,
      refreshAccess,
    ],
  )

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext)
  if (!context) throw new Error('useAdminAuth must be used within AdminAuthProvider')
  return context
}
