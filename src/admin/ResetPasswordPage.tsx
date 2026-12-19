import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  ShieldCheck,
} from 'lucide-react'
import { buttonStyles } from '../components/common/Button'
import { Logo } from '../components/common/Logo'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { isSupabaseConfigured, supabase } from '../services/supabase'

/**
 * Password recovery landing page. Supabase puts a recovery session in the URL
 * hash (`type=recovery`); the client is configured with detectSessionInUrl, so
 * by the time this renders there is usually a temporary session. The form only
 * calls `updateUser({ password })`, which Supabase authorises with that session.
 */
export function ResetPasswordPage() {
  useDocumentMeta('Reset password · Admin')

  const [checking, setChecking] = useState(true)
  const [hasSession, setHasSession] = useState(false)
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setChecking(false)
      return
    }

    let active = true
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      setHasSession(Boolean(data.session))
      setChecking(false)
    })

    const { data: subscription } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return
      if (event === 'PASSWORD_RECOVERY' || session) {
        setHasSession(true)
        setChecking(false)
      }
    })

    return () => {
      active = false
      subscription.subscription.unsubscribe()
    }
  }, [])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!supabase) return
    setError(null)

    if (password.length < 12) {
      setError('Use at least 12 characters.')
      return
    }
    if (password !== confirm) {
      setError('The passwords do not match.')
      return
    }

    setBusy(true)
    try {
      const { error: updateError } = await supabase.auth.updateUser({ password })
      if (updateError) throw new Error(updateError.message)
      await supabase.rpc('log_audit', {
        action: 'password_reset_completed',
        detail: {},
      })
      await supabase.auth.signOut()
      setDone(true)
    } catch (resetError) {
      setError(resetError instanceof Error ? resetError.message : 'Could not update the password.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-page px-4 py-10 text-ink">
      <div className="pointer-events-none absolute inset-0 blueprint opacity-30" aria-hidden="true" />
      <div className="relative w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Logo subtitle="Content Studio" />
        </div>

        <div className="glass rounded-3xl p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Account recovery
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold tracking-tight">
            Set a new password
          </h1>

          {!isSupabaseConfigured ? (
            <>
              <p className="mt-2 text-sm leading-6 text-muted">
                Supabase is not configured in this build, so password recovery is
                unavailable. Add <code className="rounded bg-surface/60 px-1">VITE_SUPABASE_URL</code>{' '}
                and the anon key first.
              </p>
              <Link to="/admin" className={buttonStyles('ghost', 'md', 'mt-5')}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to sign in
              </Link>
            </>
          ) : checking ? (
            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <Loader2 className="h-4 w-4 animate-spin text-accent" aria-hidden="true" />
              Checking the recovery link…
            </p>
          ) : done ? (
            <>
              <p className="mt-2 flex items-start gap-2 text-sm leading-6 text-muted">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                Password updated. Sign in again with the new password; you will still be
                asked for the email code and authenticator.
              </p>
              <Link to="/admin" className={buttonStyles('primary', 'md', 'mt-5')}>
                <KeyRound className="h-4 w-4" aria-hidden="true" />
                Go to sign in
              </Link>
            </>
          ) : !hasSession ? (
            <>
              <p className="mt-2 flex items-start gap-2 text-sm leading-6 text-muted">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                This page needs the reset link from your email. Request a new one from the
                sign-in screen; the link expires and can only be used once.
              </p>
              <Link to="/admin" className={buttonStyles('ghost', 'md', 'mt-5')}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to sign in
              </Link>
            </>
          ) : (
            <form className="mt-4 space-y-3" onSubmit={submit}>
              <label className="block space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                  New password
                </span>
                <div className="relative">
                  <input
                    className="field pr-11"
                    type={show ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShow((current) => !current)}
                    className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted transition hover:text-ink"
                    aria-label={show ? 'Hide password' : 'Show password'}
                  >
                    {show ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </label>
              <label className="block space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Confirm new password
                </span>
                <input
                  className="field"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirm}
                  onChange={(event) => setConfirm(event.target.value)}
                />
              </label>

              {error ? (
                <p className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/5 px-3 py-2.5 text-xs leading-5 text-muted">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-300" aria-hidden="true" />
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={busy}
                className={buttonStyles('primary', 'md', 'w-full')}
              >
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                )}
                {busy ? 'Updating…' : 'Update password'}
              </button>
            </form>
          )}

          <Link
            to="/"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to the public site
          </Link>
        </div>
      </div>
    </div>
  )
}
