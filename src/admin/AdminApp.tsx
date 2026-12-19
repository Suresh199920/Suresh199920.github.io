import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Database,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  LogIn,
  Mail,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react'
import { buttonStyles } from '../components/common/Button'
import { Logo } from '../components/common/Logo'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { isSupabaseConfigured, supabase } from '../services/supabase'
import { cn } from '../lib/utils'
import {
  isLocalAdminMode,
  localAdminConfigured,
  localAdminEmail,
} from '../lib/localStudio'
import { AdminAuthProvider, useAdminAuth } from './AdminAuth'
import { AdminShell } from './AdminShell'


export function AdminApp() {
  return (
    <AdminAuthProvider>
      <AdminGate />
    </AdminAuthProvider>
  )
}

function AdminGate() {
  const { ready, stage, accessError } = useAdminAuth()

  if (!isSupabaseConfigured && !isLocalAdminMode) return <AdminSetupPage />
  if (!ready) return <AdminSplash />

  switch (stage) {
    case 'signed_out':
      return <AdminLoginPage />
    case 'email_otp':
      return <EmailOtpPage />
    case 'totp_enroll':
      return <TotpEnrollPage />
    case 'totp_verify':
      return <TotpVerifyPage />
    case 'unauthorized':
      return <AdminUnauthorizedPage message={accessError} />
    case 'authenticated':
      return <AdminShell />
    default:
      return <AdminSplash />
  }
}

function AdminSplash() {
  return (
    <div className="grid min-h-screen place-items-center bg-page">
      <div className="flex flex-col items-center gap-3 text-muted">
        <Loader2 className="h-6 w-6 animate-spin text-accent" aria-hidden="true" />
        <p className="text-sm">Checking administrator access…</p>
      </div>
    </div>
  )
}

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="mt-2 overflow-x-auto rounded-xl border border-line/25 bg-[#02101f] px-3 py-2.5 text-[11.5px] leading-5 text-[#b9e7ff]">
      <code>{children}</code>
    </pre>
  )
}

/* --------------------------------------------------------------------------
 * Shared authentication layout
 * ------------------------------------------------------------------------ */

const STEPS = [
  { id: 1, label: 'Password', icon: Lock },
  { id: 2, label: 'Email code', icon: Mail },
  { id: 3, label: 'Authenticator', icon: Smartphone },
] as const

function AuthFrame({
  step,
  title,
  description,
  children,
}: {
  step: 1 | 2 | 3
  title: string
  description: ReactNode
  children: ReactNode
}) {
  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-page px-4 py-10 text-ink">
      <div className="pointer-events-none absolute inset-0 blueprint opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Logo subtitle="Content Studio" />
        </div>

        <div className="glass rounded-3xl p-6 sm:p-8">
          <ol className="mb-6 flex items-center gap-1.5" aria-label="Sign-in steps">
            {STEPS.map((item) => {
              const Icon = item.icon
              const done = item.id < step
              const active = item.id === step
              return (
                <li key={item.id} className="flex flex-1 items-center gap-1.5">
                  <span
                    className={cn(
                      'grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[10px] font-bold',
                      done && 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300',
                      active && 'border-accent/50 bg-accent/15 text-accent',
                      !done && !active && 'border-line/30 bg-surface/30 text-muted/50',
                    )}
                    title={item.label}
                  >
                    {done ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <span
                    className={cn(
                      'hidden text-[10px] font-semibold uppercase tracking-[0.1em] sm:block',
                      active ? 'text-ink' : 'text-muted/55',
                    )}
                  >
                    {item.label}
                  </span>
                  {item.id < 3 ? (
                    <span
                      className={cn(
                        'ml-auto hidden h-px flex-1 sm:block',
                        done ? 'bg-emerald-400/30' : 'bg-line/20',
                      )}
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              )
            })}
          </ol>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Step {step} of 3
          </span>

          <h1 className="mt-4 font-display text-2xl font-bold tracking-tight">{title}</h1>
          <div className="mt-2 text-sm leading-6 text-muted">{description}</div>

          <div className="mt-6">{children}</div>
        </div>

        <Link
          to="/"
          className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to the public site
        </Link>
      </div>
    </div>
  )
}

function AuthError({ message }: { message: string | null }) {
  if (!message) return null
  return (
    <div className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/5 px-3 py-2.5">
      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-300" aria-hidden="true" />
      <p className="text-xs leading-5 text-muted">{message}</p>
    </div>
  )
}

function CodeInput({
  id,
  value,
  onChange,
  label,
  placeholder = '000000',
  maxLength = 6,
  autoFocus = false,
}: {
  id: string
  value: string
  onChange: (value: string) => void
  label: string
  placeholder?: string
  maxLength?: number
  autoFocus?: boolean
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted"
      >
        {label}
      </label>
      <input
        id={id}
        className="field text-center font-mono text-lg tracking-[0.4em]"
        inputMode="numeric"
        autoComplete="one-time-code"
        autoFocus={autoFocus}
        required
        maxLength={maxLength}
        value={value}
        onChange={(event) => onChange(event.target.value.replace(/[^\d]/g, ''))}
        placeholder={placeholder}
      />
    </div>
  )
}

/* --------------------------------------------------------------------------
 * Step 1 — password
 * ------------------------------------------------------------------------ */

function AdminLoginPage() {
  useDocumentMeta('Admin sign in', 'Sign in to the portfolio content studio.')

  const local = isLocalAdminMode
  const { signIn, accessError } = useAdminAuth()
  const [email, setEmail] = useState(() => (local ? localAdminEmail() : ''))
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [resetOpen, setResetOpen] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [resetBusy, setResetBusy] = useState(false)
  const [resetNotice, setResetNotice] = useState<string | null>(null)

  const sendReset = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!supabase) return
    setResetBusy(true)
    setResetNotice(null)
    setError(null)
    try {
      const target = resetEmail.trim() || email.trim()
      if (!target) throw new Error('Enter the administrator email first.')
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(target, {
        redirectTo: `${window.location.origin}/admin/reset`,
      })
      if (resetError) throw new Error(resetError.message)
      setResetNotice(
        'If that address belongs to an administrator, a one-time reset link is on its way. Open it to choose a new password.',
      )
    } catch (resetError) {
      setError(resetError instanceof Error ? resetError.message : 'Could not send the reset link.')
    } finally {
      setResetBusy(false)
    }
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setBusy(true)
    try {
      await signIn(email, password)
    } catch (signInError) {
      setError(signInError instanceof Error ? signInError.message : 'Sign-in failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthFrame
      step={1}
      title={local ? 'Local studio sign in' : 'Sign in'}
      description={
        local ? (
          <>
            Supabase is not configured, so this development server runs the local
            studio. Sign in with the local email and password from{' '}
            <code className="rounded bg-surface/60 px-1">.env.local</code>. Social
            links you publish here are stored in this browser and appear on the
            local site immediately.
          </>
        ) : (
          <>
            Use the email and password created in Supabase Authentication. After the
            password, you will confirm a one-time email code and your authenticator app.
            Accounts without an <code className="rounded bg-surface/60 px-1">admin_users</code>{' '}
            record cannot continue.
          </>
        )
      }
    >
      <form className="space-y-4" onSubmit={onSubmit}>
        {local && !localAdminConfigured() ? (
          <AuthError message="Local studio password is not set. Add VITE_LOCAL_ADMIN_PASSWORD to .env.local and restart the dev server." />
        ) : null}

        <div className="space-y-1.5">
          <label
            htmlFor="admin-email"
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted"
          >
            Email
          </label>
          <input
            id="admin-email"
            className="field"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="admin-password"
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="admin-password"
              className="field pr-11"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted transition hover:text-ink"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AuthError message={error ?? accessError} />

        <button type="submit" disabled={busy} className={buttonStyles('primary', 'md', 'w-full')}>
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <LogIn className="h-4 w-4" aria-hidden="true" />
          )}
          {busy ? 'Signing in…' : 'Continue'}
        </button>
      </form>

      {local ? (
        <p className="mt-4 text-[11px] leading-5 text-muted/70">
          Local studio mode — changes are saved in this browser only. Connect Supabase
          to switch to the full, database-backed content studio.
        </p>
      ) : (
        <>
          <button
            type="button"
            onClick={() => {
              setResetOpen((current) => !current)
              if (!resetOpen) setResetEmail(email)
            }}
            className="mt-4 text-[11px] font-medium text-accent transition hover:underline"
          >
            {resetOpen ? 'Hide password reset' : 'Forgot password?'}
          </button>

          {resetOpen ? (
            <form
              className="mt-3 space-y-2 rounded-2xl border border-line/25 bg-page/40 p-3"
              onSubmit={sendReset}
            >
              <label className="block space-y-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Administrator email
                </span>
                <input
                  className="field py-2 text-[12.5px]"
                  type="email"
                  autoComplete="email"
                  value={resetEmail}
                  onChange={(event) => setResetEmail(event.target.value)}
                  placeholder="you@example.com"
                />
              </label>
              <button type="submit" disabled={resetBusy} className={buttonStyles('ghost', 'sm', 'w-full')}>
                {resetBusy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {resetBusy ? 'Sending…' : 'Email a reset link'}
              </button>
              {resetNotice ? (
                <p className="text-[11px] leading-5 text-muted">{resetNotice}</p>
              ) : null}
              <p className="text-[10px] leading-4 text-muted/65">
                Reset links require a configured Supabase email provider. The link opens{' '}
                <code className="rounded bg-surface/60 px-1">/admin/reset</code>.
              </p>
            </form>
          ) : null}

          <p className="mt-4 text-[11px] leading-5 text-muted/70">
            There is no public admin registration. New administrators are created in the
            Supabase dashboard and added to <code className="rounded bg-surface/60 px-1">public.admin_users</code>.
          </p>
        </>
      )}
    </AuthFrame>
  )
}

/* --------------------------------------------------------------------------
 * Step 2 — email one-time code
 * ------------------------------------------------------------------------ */

function EmailOtpPage() {
  useDocumentMeta('Email verification · Admin')

  const {
    session,
    signOut,
    requestEmailOtp,
    verifyEmailOtp,
    accessError,
    otpSentAt,
  } = useAdminAuth()
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [resending, setResending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [now, setNow] = useState(Date.now())

  const email = session?.user.email ?? ''
  const masked = useMemo(() => {
    if (!email.includes('@')) return email
    const [local, domain] = email.split('@')
    const visible = local.slice(0, 2)
    return `${visible}${'•'.repeat(Math.max(local.length - 2, 3))}@${domain}`
  }, [email])

  const cooldown = otpSentAt
    ? Math.max(0, Math.ceil((60_000 - (now - otpSentAt)) / 1000))
    : 0

  useEffect(() => {
    if (!otpSentAt) return
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [otpSentAt])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setNotice(null)
    setBusy(true)
    try {
      await verifyEmailOtp(code)
      setCode('')
    } catch (otpError) {
      setError(otpError instanceof Error ? otpError.message : 'Verification failed.')
    } finally {
      setBusy(false)
    }
  }

  const resend = async () => {
    setError(null)
    setNotice(null)
    setResending(true)
    try {
      await requestEmailOtp()
      setNow(Date.now())
      setNotice('A new sign-in code was sent to your email.')
    } catch (resendError) {
      setError(resendError instanceof Error ? resendError.message : 'Could not resend the code.')
    } finally {
      setResending(false)
    }
  }

  return (
    <AuthFrame
      step={2}
      title="Enter your email code"
      description={
        <>
          We sent a one-time sign-in code to <strong className="text-ink">{masked}</strong>.
          Enter it below to continue to the authenticator step. The code expires quickly
          and every request is rate-limited.
        </>
      }
    >
      <form className="space-y-4" onSubmit={submit}>
        <CodeInput
          id="email-otp"
          label="One-time code"
          value={code}
          onChange={setCode}
          autoFocus
        />

        <AuthError message={error ?? accessError} />
        {notice ? (
          <p className="rounded-xl border border-emerald-400/25 bg-emerald-400/5 px-3 py-2 text-xs leading-5 text-muted">
            {notice}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={busy || code.length < 6}
          className={buttonStyles('primary', 'md', 'w-full')}
        >
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Mail className="h-4 w-4" aria-hidden="true" />
          )}
          {busy ? 'Verifying…' : 'Verify email code'}
        </button>
      </form>

      <div className="mt-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => void resend()}
          disabled={resending || cooldown > 0}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-accent transition disabled:text-muted/50"
        >
          <RefreshCw
            className={cn('h-3.5 w-3.5', resending && 'animate-spin')}
            aria-hidden="true"
          />
          {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
        </button>
        <button
          type="button"
          onClick={() => void signOut()}
          className="text-[11px] font-medium text-muted transition hover:text-ink"
        >
          Cancel and sign out
        </button>
      </div>
    </AuthFrame>
  )
}

/* --------------------------------------------------------------------------
 * Step 3a — authenticator enrollment
 * ------------------------------------------------------------------------ */

function TotpEnrollPage() {
  useDocumentMeta('Authenticator setup · Admin')

  const {
    enrollment,
    startTotpEnrollment,
    confirmTotpEnrollment,
    signOut,
    accessError,
  } = useAdminAuth()
  const [starting, setStarting] = useState(false)
  const [busy, setBusy] = useState(false)
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const started = useRef(false)

  useEffect(() => {
    if (started.current || enrollment) return
    started.current = true
    setStarting(true)
    startTotpEnrollment()
      .catch((enrollError) => {
        setError(enrollError instanceof Error ? enrollError.message : 'Enrollment failed.')
      })
      .finally(() => setStarting(false))
  }, [enrollment, startTotpEnrollment])

  const copySecret = async () => {
    if (!enrollment) return
    try {
      await navigator.clipboard.writeText(enrollment.secret)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Clipboard access was blocked. Select the secret and copy it manually.')
    }
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setBusy(true)
    try {
      await confirmTotpEnrollment(code)
    } catch (confirmError) {
      setError(confirmError instanceof Error ? confirmError.message : 'Activation failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthFrame
      step={3}
      title="Set up your authenticator"
      description={
        <>
          Scan the QR code with an authenticator app (1Password, Authy, Google
          Authenticator, Microsoft Authenticator). Then enter the current six-digit code
          to activate it. This factor is required on every new login.
        </>
      }
    >
      {starting ? (
        <div className="flex items-center gap-2 rounded-xl border border-line/25 bg-page/40 px-3 py-6 text-sm text-muted">
          <Loader2 className="h-4 w-4 animate-spin text-accent" aria-hidden="true" />
          Preparing your authenticator…
        </div>
      ) : enrollment ? (
        <div className="space-y-4">
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-line/25 bg-white p-4">
            <img
              src={enrollment.qrCode}
              alt="Authenticator enrollment QR code"
              className="h-44 w-44"
            />
            <p className="text-center text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#0b3a63]">
              Scan with your authenticator app
            </p>
          </div>

          <div className="rounded-2xl border border-line/25 bg-page/40 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Manual setup key
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <code className="min-w-0 flex-1 break-all font-mono text-[12px] text-ink">
                {enrollment.secret}
              </code>
              <button
                type="button"
                onClick={() => void copySecret()}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line/25 text-muted transition hover:text-ink"
                aria-label="Copy authenticator secret"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <form className="space-y-4" onSubmit={submit}>
            <CodeInput
              id="enroll-totp"
              label="Six-digit code from the app"
              value={code}
              onChange={setCode}
              autoFocus
            />
            <AuthError message={error} />
            <button
              type="submit"
              disabled={busy || code.length < 6}
              className={buttonStyles('primary', 'md', 'w-full')}
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              )}
              {busy ? 'Activating…' : 'Activate authenticator'}
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-3">
          <AuthError message={error ?? accessError} />
          <button
            type="button"
            onClick={() => {
              started.current = true
              setStarting(true)
              startTotpEnrollment()
                .catch((enrollError) =>
                  setError(
                    enrollError instanceof Error ? enrollError.message : 'Enrollment failed.',
                  ),
                )
                .finally(() => setStarting(false))
            }}
            className={buttonStyles('primary', 'md', 'w-full')}
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => void signOut()}
        className="mt-4 text-[11px] font-medium text-muted transition hover:text-ink"
      >
        Cancel and sign out
      </button>
    </AuthFrame>
  )
}

/* --------------------------------------------------------------------------
 * Step 3b — authenticator verification (with recovery code fallback)
 * ------------------------------------------------------------------------ */

function TotpVerifyPage() {
  useDocumentMeta('Authenticator verification · Admin')

  const { verifyTotp, redeemRecoveryCode, signOut, accessError } = useAdminAuth()
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [mode, setMode] = useState<'totp' | 'recovery'>('totp')
  const [recoveryCode, setRecoveryCode] = useState('')
  const [recoveryBusy, setRecoveryBusy] = useState(false)

  const submitTotp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setBusy(true)
    try {
      await verifyTotp(code)
      setCode('')
    } catch (verifyError) {
      setError(verifyError instanceof Error ? verifyError.message : 'Verification failed.')
    } finally {
      setBusy(false)
    }
  }

  const submitRecovery = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setRecoveryBusy(true)
    try {
      await redeemRecoveryCode(recoveryCode)
      setRecoveryCode('')
    } catch (recoveryError) {
      setError(
        recoveryError instanceof Error ? recoveryError.message : 'Recovery failed.',
      )
    } finally {
      setRecoveryBusy(false)
    }
  }

  return (
    <AuthFrame
      step={3}
      title="Confirm your authenticator"
      description={
        mode === 'totp' ? (
          <>
            Enter the current six-digit code from your authenticator app. If you have
            lost the device, use one of your single-use recovery codes instead.
          </>
        ) : (
          <>
            Enter one recovery code. Each code works once, is invalidated on use, and
            grants a short one-hour session. Regenerate your codes from Security after
            signing back in.
          </>
        )
      }
    >
      {mode === 'totp' ? (
        <form className="space-y-4" onSubmit={submitTotp}>
          <CodeInput
            id="verify-totp"
            label="Authenticator code"
            value={code}
            onChange={setCode}
            autoFocus
          />
          <AuthError message={error ?? accessError} />
          <button
            type="submit"
            disabled={busy || code.length < 6}
            className={buttonStyles('primary', 'md', 'w-full')}
          >
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            )}
            {busy ? 'Verifying…' : 'Verify and continue'}
          </button>
        </form>
      ) : (
        <form className="space-y-4" onSubmit={submitRecovery}>
          <div className="space-y-1.5">
            <label
              htmlFor="recovery-code"
              className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted"
            >
              Recovery code
            </label>
            <input
              id="recovery-code"
              className="field text-center font-mono uppercase tracking-[0.18em]"
              autoComplete="off"
              autoFocus
              required
              value={recoveryCode}
              onChange={(event) => setRecoveryCode(event.target.value.toUpperCase())}
              placeholder="XXXXX-XXXXX"
            />
          </div>
          <AuthError message={error ?? accessError} />
          <button
            type="submit"
            disabled={recoveryBusy || recoveryCode.replace(/[^A-Z0-9]/g, '').length < 8}
            className={buttonStyles('primary', 'md', 'w-full')}
          >
            {recoveryBusy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <KeyRound className="h-4 w-4" aria-hidden="true" />
            )}
            {recoveryBusy ? 'Checking code…' : 'Use recovery code'}
          </button>
        </form>
      )}

      <div className="mt-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            setMode((current) => (current === 'totp' ? 'recovery' : 'totp'))
            setError(null)
          }}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-accent transition"
        >
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          {mode === 'totp' ? 'Use a recovery code' : 'Back to authenticator code'}
        </button>
        <button
          type="button"
          onClick={() => void signOut()}
          className="text-[11px] font-medium text-muted transition hover:text-ink"
        >
          Sign out
        </button>
      </div>
    </AuthFrame>
  )
}

/* --------------------------------------------------------------------------
 * Setup / unauthorized screens
 * ------------------------------------------------------------------------ */

function AdminSetupPage() {
  useDocumentMeta('Admin setup', 'Connect Supabase to enable the content studio.')

  return (
    <div className="min-h-screen bg-page text-ink">
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <Logo subtitle="Content Studio" />

        <div className="glass mt-8 rounded-3xl p-5 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300">
            <Database className="h-3.5 w-3.5" aria-hidden="true" />
            Setup required
          </span>

          <h1 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Connect Supabase to unlock the admin
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            The public portfolio runs without a backend. The content studio needs a
            Supabase project for authentication, the content tables and file storage.
            Nothing is published until you deploy the site.
          </p>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <StatusRow
              label="VITE_SUPABASE_URL"
              configured={Boolean(import.meta.env.VITE_SUPABASE_URL)}
            />
            <StatusRow
              label="VITE_SUPABASE_ANON_KEY"
              configured={Boolean(import.meta.env.VITE_SUPABASE_ANON_KEY)}
            />
          </div>

          <ol className="mt-7 space-y-5">
            <SetupStep number={1} title="Create a free Supabase project">
              Open the{' '}
              <a
                href="https://supabase.com/dashboard"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent underline decoration-accent/40 underline-offset-2"
              >
                Supabase dashboard
              </a>{' '}
              and create a project. Wait for the database to finish provisioning.
            </SetupStep>

            <SetupStep number={2} title="Run the schema">
              In <strong className="text-ink">SQL Editor</strong>, open{' '}
              <code className="rounded bg-surface/60 px-1.5 py-0.5 text-[11px] text-ink">
                supabase/schema.sql
              </code>{' '}
              from this project and run the whole file. It creates the content tables,
              the homepage tables, the audit log, the{' '}
              <code className="rounded bg-surface/60 px-1 py-0.5 text-[11px] text-ink">
                admin_users
              </code>{' '}
              table, row-level security and the{' '}
              <code className="rounded bg-surface/60 px-1 py-0.5 text-[11px] text-ink">
                portfolio-media
              </code>{' '}
              storage bucket.
            </SetupStep>

            <SetupStep number={3} title="Add the environment variables">
              Copy <code className="rounded bg-surface/60 px-1 py-0.5 text-[11px] text-ink">
                .env.example
              </code>{' '}
              to <code className="rounded bg-surface/60 px-1 py-0.5 text-[11px] text-ink">.env</code>{' '}
              and add the project URL and anon (publishable) key from{' '}
              <strong className="text-ink">Project Settings → API</strong>.
              <CodeBlock>{`VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key`}</CodeBlock>
              Never use the service-role key in this file. Restart the dev server after
              saving.
            </SetupStep>

            <SetupStep number={4} title="Create your administrator account">
              In <strong className="text-ink">Authentication → Users</strong>, add a user
              with your email and a strong password, and confirm the email. Then run this
              once in the SQL Editor:
              <CodeBlock>{`insert into public.admin_users (user_id, email)
select id, email from auth.users
where email = 'you@example.com'
on conflict (user_id) do nothing;`}</CodeBlock>
              Keep public sign-ups disabled in Authentication → Providers → Email.
            </SetupStep>

            <SetupStep number={5} title="Enable email codes">
              In <strong className="text-ink">Authentication → Email Templates</strong>,
              review the magic-link / OTP template. In{' '}
              <strong className="text-ink">Providers → Email</strong>, keep the built-in
              SMTP for testing or add your own SMTP provider so sign-in codes are
              delivered. The email OTP step cannot be completed until email delivery
              works.
            </SetupStep>

            <SetupStep number={6} title="Sign in and enrol your authenticator">
              Restart{' '}
              <code className="rounded bg-surface/60 px-1 py-0.5 text-[11px] text-ink">
                npm run dev
              </code>
              , return to <code className="rounded bg-surface/60 px-1 py-0.5 text-[11px] text-ink">/admin</code>{' '}
              and sign in. After the email code you will be asked to scan an
              authenticator QR code. Then open{' '}
              <strong className="text-ink">Security</strong> to generate recovery codes
              and import starter content from Settings.
            </SetupStep>
          </ol>

          <div className="mt-7 flex flex-wrap gap-2">
            <a
              href="https://supabase.com/dashboard"
              target="_blank"
              rel="noreferrer"
              className={buttonStyles('primary', 'md')}
            >
              Open Supabase
            </a>
            <Link to="/" className={buttonStyles('ghost', 'md')}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to site
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatusRow({ label, configured }: { label: string; configured: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-line/25 bg-page/40 px-3 py-2">
      <span className="font-mono text-[10.5px] text-muted">{label}</span>
      <span
        className={
          configured
            ? 'inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-emerald-300'
            : 'inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-amber-300'
        }
      >
        {configured ? (
          <Check className="h-3 w-3" aria-hidden="true" />
        ) : (
          <X className="h-3 w-3" aria-hidden="true" />
        )}
        {configured ? 'Set' : 'Missing'}
      </span>
    </div>
  )
}

function SetupStep({
  number,
  title,
  children,
}: {
  number: number
  title: string
  children: ReactNode
}) {
  return (
    <li className="flex gap-3">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 text-[11px] font-bold text-accent">
        {number}
      </span>
      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-ink">{title}</h2>
        <div className="mt-1 text-[13px] leading-6 text-muted">{children}</div>
      </div>
    </li>
  )
}

function AdminUnauthorizedPage({ message }: { message: string | null }) {
  useDocumentMeta('Admin access', 'Administrator access is required.')

  const { signOut, refreshAccess } = useAdminAuth()
  const [checking, setChecking] = useState(false)

  const retry = async () => {
    setChecking(true)
    try {
      await refreshAccess()
    } finally {
      setChecking(false)
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-page px-4 py-10 text-ink">
      <div className="glass w-full max-w-lg rounded-3xl p-6 sm:p-8">
        <span className="grid h-11 w-11 place-items-center rounded-2xl border border-amber-400/35 bg-amber-400/10 text-amber-300">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-2xl font-bold">Administrator access required</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          {message ??
            'This account is signed in but is not listed in public.admin_users.'}
        </p>

        <div className="mt-4 rounded-2xl border border-line/25 bg-page/40 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            Fix it in the Supabase SQL editor
          </p>
          <CodeBlock>{`insert into public.admin_users (user_id, email)
select id, email from auth.users
where email = 'your-admin-email@example.com'
on conflict (user_id) do nothing;`}</CodeBlock>
          <p className="mt-2 text-[11px] leading-5 text-muted">
            If the table is missing, run{' '}
            <code className="rounded bg-surface/60 px-1">supabase/schema.sql</code> first.
            Then press Retry.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={retry}
            disabled={checking}
            className={buttonStyles('primary', 'md')}
          >
            {checking ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            )}
            Retry access check
          </button>
          <button type="button" onClick={() => void signOut()} className={buttonStyles('ghost', 'md')}>
            Sign out
          </button>
        </div>
      </div>
    </div>
  )
}
