import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Trash2,
} from 'lucide-react'
import { useToast } from '../../context/ToastProvider'
import { buttonStyles } from '../../components/common/Button'
import { useDocumentMeta } from '../../hooks/useDocumentMeta'
import { cn, formatDateTime } from '../../lib/utils'
import { supabase } from '../../services/supabase'
import {
  AdminBadge,
  AdminError,
  AdminLoading,
  AdminNotice,
  AdminPageHeader,
  ConfirmDialog,
} from '../components/AdminUI'
import { useAdminAuth } from '../AdminAuth'
import {
  currentAssuranceLevel,
  enrollTotp,
  listTotpFactors,
  unenrollTotp,
  verifyTotpCode,
  type TotpEnrollment,
  type TotpFactorSummary,
} from '../auth/mfa'
import { generateRecoveryCodes } from '../auth/recovery'
import {
  checkMfaAccess,
  errorMessage,
  fetchAuditLogs,
  getRecoveryStatus,
  safeLogAudit,
  storeRecoveryCodes,
} from '../services'
import type { AuditLog, RecoveryStatus } from '../types'

const ACTION_LABELS: Record<string, string> = {
  password_sign_in: 'Password sign-in',
  email_otp_requested: 'Email code requested',
  email_otp_verified: 'Email code verified',
  email_otp_failed: 'Incorrect email code',
  mfa_enrolled: 'Authenticator enrolled',
  mfa_verified: 'Authenticator verified',
  mfa_failed: 'Incorrect authenticator code',
  mfa_removed: 'Authenticator removed',
  recovery_codes_generated: 'Recovery codes regenerated',
  recovery_code_redeemed: 'Recovery code used',
  recovery_code_failed: 'Invalid recovery code',
  signed_out: 'Signed out',
  signed_out_all: 'Signed out all sessions',
  signed_out_inactivity: 'Signed out after inactivity',
  password_changed: 'Password changed',
  password_reset_completed: 'Password reset completed',
  email_change_requested: 'Email change requested',
  site_settings_updated: 'Homepage copy updated',
  preview_sections_updated: 'Preview section updated',
  preview_section_deleted: 'Preview section deleted',
  social_links_updated: 'Social links updated',
  social_link_deleted: 'Social link deleted',
  site_content_imported: 'Starter site content imported',
  content_created: 'Content created',
  content_updated: 'Content updated',
  content_deleted: 'Content deleted',
  content_imported: 'Content imported',
  message_updated: 'Message updated',
  message_deleted: 'Message deleted',
  media_uploaded: 'Media uploaded',
  media_deleted: 'Media deleted',
}

function actionLabel(action: string) {
  return ACTION_LABELS[action] ?? action.replace(/_/g, ' ')
}

function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: ReactNode
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
        {label}
      </span>
      {children}
      {hint ? <span className="block text-[11px] leading-5 text-muted/70">{hint}</span> : null}
    </label>
  )
}

function StatusTile({
  label,
  value,
  tone = 'neutral',
}: {
  label: string
  value: string
  tone?: 'neutral' | 'success' | 'warning' | 'danger'
}) {
  const dot = {
    neutral: 'bg-muted/60',
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
    danger: 'bg-red-400',
  }[tone]

  return (
    <div className="rounded-xl border border-line/20 bg-page/40 px-3 py-2.5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">{label}</p>
      <p className="mt-1 flex items-center gap-1.5 text-[12.5px] font-medium text-ink">
        <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', dot)} aria-hidden="true" />
        <span className="truncate">{value}</span>
      </p>
    </div>
  )
}

export function SecurityPage() {
  useDocumentMeta('Security · Admin')

  const { session, signOut } = useAdminAuth()
  const { toast } = useToast()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [recovery, setRecovery] = useState<RecoveryStatus>({ total: 0, remaining: 0 })
  const [factors, setFactors] = useState<TotpFactorSummary[]>([])
  const [aal, setAal] = useState<{ current: string; next: string }>({ current: 'aal1', next: 'aal1' })
  const [serverAccess, setServerAccess] = useState(false)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [changingPassword, setChangingPassword] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const [newEmail, setNewEmail] = useState('')
  const [changingEmail, setChangingEmail] = useState(false)

  const [signingOutAll, setSigningOutAll] = useState(false)
  const [confirmSignOutAll, setConfirmSignOutAll] = useState(false)

  const [codesOpen, setCodesOpen] = useState(false)
  const [generatedCodes, setGeneratedCodes] = useState<string[]>([])
  const [generating, setGenerating] = useState(false)
  const [codesAcknowledged, setCodesAcknowledged] = useState(false)

  const [enrollment, setEnrollment] = useState<TotpEnrollment | null>(null)
  const [enrolling, setEnrolling] = useState(false)
  const [enrollCode, setEnrollCode] = useState('')
  const [confirmingFactor, setConfirmingFactor] = useState(false)
  const [removeTarget, setRemoveTarget] = useState<TotpFactorSummary | null>(null)
  const [removing, setRemoving] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)

    const [logsResult, statusResult, factorsResult, levelResult, accessResult] =
      await Promise.allSettled([
        fetchAuditLogs(60),
        getRecoveryStatus(),
        listTotpFactors(),
        currentAssuranceLevel(),
        checkMfaAccess(),
      ])

    if (logsResult.status === 'fulfilled') setLogs(logsResult.value)
    if (statusResult.status === 'fulfilled') setRecovery(statusResult.value)
    if (factorsResult.status === 'fulfilled') setFactors(factorsResult.value)
    if (levelResult.status === 'fulfilled') {
      setAal({
        current: levelResult.value.currentLevel,
        next: levelResult.value.nextLevel,
      })
    }
    if (accessResult.status === 'fulfilled') setServerAccess(accessResult.value)

    const hardFailure =
      factorsResult.status === 'rejected' || levelResult.status === 'rejected'
    if (hardFailure) {
      const reason =
        factorsResult.status === 'rejected'
          ? factorsResult.reason
          : levelResult.status === 'rejected'
            ? levelResult.reason
            : null
      setError(
        `${errorMessage(reason)} — run supabase/schema.sql if the security tables or functions are missing.`,
      )
    }

    setLoading(false)
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const verifiedFactors = useMemo(
    () => factors.filter((factor) => factor.status === 'verified'),
    [factors],
  )

  const emailVerified = Boolean(session?.user.email_confirmed_at)

  const changePassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!supabase || !session?.user.email) return

    if (newPassword.length < 12) {
      toast('Use at least 12 characters for the new password.', { tone: 'warning' })
      return
    }
    if (newPassword !== confirmPassword) {
      toast('The new password and confirmation do not match.', { tone: 'warning' })
      return
    }

    setChangingPassword(true)
    try {
      const reauth = await supabase.auth.signInWithPassword({
        email: session.user.email,
        password: currentPassword,
      })
      if (reauth.error) throw new Error('The current password is not correct.')

      const update = await supabase.auth.updateUser({ password: newPassword })
      if (update.error) throw new Error(update.error.message)

      await safeLogAudit('password_changed', {})
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      toast('Password updated. Other sessions keep their tokens until they expire.', {
        tone: 'success',
        title: 'Password changed',
      })
    } catch (passwordError) {
      toast(errorMessage(passwordError), { tone: 'warning', title: 'Could not change password' })
    } finally {
      setChangingPassword(false)
    }
  }

  const changeEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!supabase) return
    if (!newEmail.includes('@')) {
      toast('Enter a valid email address.', { tone: 'warning' })
      return
    }

    setChangingEmail(true)
    try {
      const result = await supabase.auth.updateUser({ email: newEmail.trim() })
      if (result.error) throw new Error(result.error.message)
      await safeLogAudit('email_change_requested', {})
      setNewEmail('')
      toast(
        'Supabase sent a confirmation link to the new address. The change only applies after it is confirmed.',
        { tone: 'success', title: 'Confirm your new email' },
      )
    } catch (emailError) {
      toast(errorMessage(emailError), { tone: 'warning', title: 'Could not request email change' })
    } finally {
      setChangingEmail(false)
    }
  }

  const signOutEverywhere = async () => {
    if (!supabase) return
    setSigningOutAll(true)
    try {
      await safeLogAudit('signed_out_all', {})
      const { error: signOutError } = await supabase.auth.signOut({ scope: 'global' })
      if (signOutError) throw new Error(signOutError.message)
      toast('Every session for this account was revoked.', {
        tone: 'success',
        title: 'Signed out everywhere',
      })
    } catch (signOutError) {
      toast(errorMessage(signOutError), { tone: 'warning', title: 'Could not revoke sessions' })
    } finally {
      setSigningOutAll(false)
      setConfirmSignOutAll(false)
    }
  }

  const generateCodes = async () => {
    setGenerating(true)
    try {
      const codes = generateRecoveryCodes(10)
      await storeRecoveryCodes(codes)
      setGeneratedCodes(codes)
      setCodesAcknowledged(false)
      setCodesOpen(true)
      await load()
    } catch (codeError) {
      toast(errorMessage(codeError), { tone: 'warning', title: 'Could not generate codes' })
    } finally {
      setGenerating(false)
    }
  }

  const copyCodes = async () => {
    try {
      await navigator.clipboard.writeText(generatedCodes.join('\n'))
      toast('Codes copied to the clipboard.', { tone: 'success' })
    } catch {
      toast('Clipboard access was blocked. Select and copy the codes manually.', {
        tone: 'warning',
      })
    }
  }

  const downloadCodes = () => {
    const blob = new Blob(
      [
        'Portfolio admin — single-use recovery codes\n',
        `Generated: ${new Date().toISOString()}\n`,
        'Each code works once. Store them somewhere safe.\n\n',
        generatedCodes.join('\n'),
        '\n',
      ],
      { type: 'text/plain' },
    )
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'portfolio-recovery-codes.txt'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  const startEnrollment = async () => {
    setEnrolling(true)
    setEnrollCode('')
    try {
      const result = await enrollTotp('Portfolio admin')
      setEnrollment(result)
    } catch (enrollError) {
      toast(errorMessage(enrollError), { tone: 'warning', title: 'Could not start enrollment' })
    } finally {
      setEnrolling(false)
    }
  }

  const confirmEnrollment = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!enrollment) return
    setConfirmingFactor(true)
    try {
      await verifyTotpCode(enrollment.factorId, enrollCode)
      await safeLogAudit('mfa_enrolled', { factorId: enrollment.factorId })
      setEnrollment(null)
      setEnrollCode('')
      await load()
      toast('New authenticator activated.', { tone: 'success', title: 'Authenticator added' })
    } catch (confirmError) {
      toast(errorMessage(confirmError), { tone: 'warning', title: 'Could not verify the code' })
    } finally {
      setConfirmingFactor(false)
    }
  }

  const removeFactor = async () => {
    if (!removeTarget) return
    setRemoving(true)
    try {
      await unenrollTotp(removeTarget.id)
      await safeLogAudit('mfa_removed', { factorId: removeTarget.id })
      setRemoveTarget(null)
      await load()
      toast(
        'Authenticator removed. If no verified factor remains, protected writes will be blocked until you enrol a new one.',
        { tone: 'warning', title: 'Authenticator removed' },
      )
    } catch (removeError) {
      toast(errorMessage(removeError), { tone: 'warning', title: 'Could not remove authenticator' })
    } finally {
      setRemoving(false)
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="System"
        title="Security"
        description="Verification status, MFA, recovery codes, sessions, password changes and the audit trail for this administrator account."
        actions={
          <button type="button" onClick={() => void load()} className={buttonStyles('ghost', 'sm')}>
            <RefreshCw className={cn('h-3.5 w-3.5', loading && 'animate-spin')} aria-hidden="true" />
            Refresh
          </button>
        }
      />

      {error ? <AdminError message={error} onRetry={() => void load()} /> : null}

      {loading ? (
        <AdminLoading label="Reading security status…" />
      ) : (
        <>
          <section className="glass rounded-2xl p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-semibold text-ink">
                  Verification status
                </h2>
                <p className="mt-0.5 text-xs text-muted">
                  Server-enforced, not just hidden buttons.
                </p>
              </div>
              <AdminBadge tone={serverAccess ? 'success' : 'warning'}>
                {serverAccess ? 'MFA verified' : 'MFA not confirmed by server'}
              </AdminBadge>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              <StatusTile
                label="Email"
                value={emailVerified ? 'Verified' : 'Not verified'}
                tone={emailVerified ? 'success' : 'danger'}
              />
              <StatusTile
                label="Authenticator"
                value={
                  verifiedFactors.length
                    ? `${verifiedFactors.length} verified factor${verifiedFactors.length === 1 ? '' : 's'}`
                    : 'Not enrolled'
                }
                tone={verifiedFactors.length ? 'success' : 'danger'}
              />
              <StatusTile
                label="Assurance level"
                value={`${aal.current.toUpperCase()} → ${aal.next.toUpperCase()}`}
                tone={aal.current === 'aal2' ? 'success' : 'warning'}
              />
              <StatusTile
                label="Recovery codes"
                value={`${recovery.remaining} of ${recovery.total} unused`}
                tone={recovery.remaining > 0 ? 'success' : 'warning'}
              />
              <StatusTile
                label="Signed in as"
                value={session?.user.email ?? '—'}
                tone="neutral"
              />
              <StatusTile
                label="Last sign-in"
                value={formatDateTime(session?.user.last_sign_in_at ?? null)}
                tone="neutral"
              />
              <StatusTile
                label="Session expires"
                value={formatDateTime(session?.expires_at ? new Date(session.expires_at * 1000).toISOString() : null)}
                tone="neutral"
              />
              <StatusTile
                label="Session id"
                value={session?.access_token ? 'Active token' : 'No session'}
                tone={session?.access_token ? 'success' : 'danger'}
              />
            </div>
          </section>

          <div className="grid gap-4 lg:grid-cols-2">
            <section className="glass rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-accent" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold text-ink">Password</h2>
              </div>
              <p className="mt-1 text-xs leading-5 text-muted">
                Changing the password requires the current one. Other devices stay signed in
                until their tokens expire; use “Sign out everywhere” below to revoke them.
              </p>

              <form className="mt-4 space-y-3" onSubmit={changePassword}>
                <Field label="Current password">
                  <div className="relative">
                    <input
                      className="field pr-11"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      required
                      value={currentPassword}
                      onChange={(event) => setCurrentPassword(event.target.value)}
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
                </Field>
                <Field label="New password" hint="At least 12 characters.">
                  <input
                    className="field"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                  />
                </Field>
                <Field label="Confirm new password">
                  <input
                    className="field"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                  />
                </Field>
                <button
                  type="submit"
                  disabled={changingPassword}
                  className={buttonStyles('primary', 'sm')}
                >
                  {changingPassword ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {changingPassword ? 'Updating…' : 'Change password'}
                </button>
              </form>
            </section>

            <section className="glass rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold text-ink">Email & sessions</h2>
              </div>
              <p className="mt-1 text-xs leading-5 text-muted">
                Changing the email sends a confirmation link to the new address. The admin
                allow-list is keyed by user id, so the account keeps its access.
              </p>

              <form className="mt-4 space-y-3" onSubmit={changeEmail}>
                <Field label="New email address">
                  <input
                    className="field"
                    type="email"
                    autoComplete="email"
                    required
                    value={newEmail}
                    onChange={(event) => setNewEmail(event.target.value)}
                    placeholder={session?.user.email ?? 'you@example.com'}
                  />
                </Field>
                <button
                  type="submit"
                  disabled={changingEmail}
                  className={buttonStyles('primary', 'sm')}
                >
                  {changingEmail ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {changingEmail ? 'Requesting…' : 'Request email change'}
                </button>
              </form>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-line/15 pt-4">
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className={buttonStyles('ghost', 'sm')}
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign out
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmSignOutAll(true)}
                  className={cn(buttonStyles('ghost', 'sm'), 'hover:border-red-400/40 hover:text-red-300')}
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign out everywhere
                </button>
              </div>

              <p className="mt-3 text-[11px] leading-5 text-muted/75">
                These are the details of the current session. The Supabase browser client
                cannot enumerate other devices; use “Sign out everywhere” to revoke every
                refresh token. Current session started{' '}
                {formatDateTime(
                  session?.user.last_sign_in_at ??
                    (session?.expires_at
                      ? new Date(
                          (session.expires_at - 3600) * 1000,
                        ).toISOString()
                      : null),
                )}
                .
              </p>
            </section>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <section className="glass rounded-2xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h2 className="font-display text-base font-semibold text-ink">Authenticator</h2>
                </div>
                <button
                  type="button"
                  onClick={() => void startEnrollment()}
                  disabled={enrolling || Boolean(enrollment)}
                  className={buttonStyles('ghost', 'sm')}
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Add authenticator
                </button>
              </div>

              <ul className="mt-3 space-y-2">
                {factors.length ? (
                  factors.map((factor) => (
                    <li
                      key={factor.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-line/20 bg-page/40 px-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] font-medium text-ink">
                          {factor.name}
                        </p>
                        <p className="text-[10.5px] text-muted">
                          {factor.status === 'verified' ? 'Verified' : 'Pending verification'}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <AdminBadge tone={factor.status === 'verified' ? 'success' : 'warning'}>
                          {factor.status}
                        </AdminBadge>
                        <button
                          type="button"
                          onClick={() => setRemoveTarget(factor)}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-line/25 text-muted transition hover:border-red-400/40 hover:text-red-300"
                          aria-label={`Remove ${factor.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))
                ) : (
                  <li className="rounded-xl border border-dashed border-line/25 px-3 py-3 text-[12px] text-muted">
                    No authenticator enrolled. Admin writes stay blocked until one is
                    verified.
                  </li>
                )}
              </ul>

              {enrollment ? (
                <form
                  className="mt-4 rounded-2xl border border-accent/25 bg-accent/5 p-4"
                  onSubmit={confirmEnrollment}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                    Scan, then verify
                  </p>
                  <div className="mt-3 flex flex-col items-center gap-2 rounded-xl bg-white p-3">
                    <img
                      src={enrollment.qrCode}
                      alt="New authenticator QR code"
                      className="h-40 w-40"
                    />
                  </div>
                  <p className="mt-2 break-all rounded-lg border border-line/25 bg-page/50 px-2.5 py-2 font-mono text-[11px] text-ink">
                    {enrollment.secret}
                  </p>
                  <div className="mt-3 flex items-end gap-2">
                    <label className="block flex-1 space-y-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                        Six-digit code
                      </span>
                      <input
                        className="field text-center font-mono tracking-[0.3em]"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        required
                        value={enrollCode}
                        onChange={(event) =>
                          setEnrollCode(event.target.value.replace(/[^\d]/g, ''))
                        }
                        placeholder="000000"
                      />
                    </label>
                    <button
                      type="submit"
                      disabled={confirmingFactor || enrollCode.length < 6}
                      className={buttonStyles('primary', 'sm')}
                    >
                      {confirmingFactor ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      Verify
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEnrollment(null)
                      setEnrollCode('')
                    }}
                    className="mt-2 text-[11px] font-medium text-muted transition hover:text-ink"
                  >
                    Cancel setup
                  </button>
                </form>
              ) : null}

              <AdminNotice tone="warning" title="Removing your last factor">
                Without a verified authenticator, RLS blocks every write until you enrol a
                new one. Recovery codes still allow a one-hour emergency session.
              </AdminNotice>
            </section>

            <section className="glass rounded-2xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <KeyRound className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h2 className="font-display text-base font-semibold text-ink">Recovery codes</h2>
                </div>
                <AdminBadge tone={recovery.remaining > 0 ? 'success' : 'warning'}>
                  {recovery.remaining} unused
                </AdminBadge>
              </div>

              <p className="mt-2 text-xs leading-5 text-muted">
                Single-use emergency codes for when the authenticator is unavailable. Codes
                are hashed with SHA-256 before storage, shown once, and invalidated on use.
                Regenerating replaces every old code.
              </p>

              <div className="mt-4 rounded-xl border border-line/20 bg-page/40 px-3 py-2.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Stored codes
                </p>
                <p className="mt-1 text-sm text-ink">
                  {recovery.total} generated · {recovery.remaining} remaining
                </p>
              </div>

              <button
                type="button"
                onClick={() => void generateCodes()}
                disabled={generating}
                className={cn(buttonStyles('primary', 'sm'), 'mt-4')}
              >
                {generating ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {generating
                  ? 'Generating…'
                  : recovery.total
                    ? 'Regenerate recovery codes'
                    : 'Generate recovery codes'}
              </button>

              <p className="mt-3 text-[10.5px] leading-5 text-muted/70">
                Generation requires a verified authenticator session. Old codes are deleted
                before new ones are stored.
              </p>
            </section>
          </div>

          <section className="glass rounded-2xl p-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-semibold text-ink">
                  Recent security activity
                </h2>
                <p className="mt-0.5 text-xs text-muted">
                  The last 60 audit events. Passwords, OTPs, recovery codes and MFA secrets
                  are never written to this log.
                </p>
              </div>
              <AdminBadge tone="info">{logs.length} events</AdminBadge>
            </div>

            {logs.length ? (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-line/20 text-[10px] uppercase tracking-[0.1em] text-muted">
                      <th className="pb-2 pr-4 font-semibold">When</th>
                      <th className="pb-2 pr-4 font-semibold">Action</th>
                      <th className="pb-2 pr-4 font-semibold">Account</th>
                      <th className="pb-2 font-semibold">Detail</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((log) => (
                      <tr key={log.id} className="border-b border-line/10 last:border-0">
                        <td className="whitespace-nowrap py-2 pr-4 text-muted">
                          {formatDateTime(log.createdAt)}
                        </td>
                        <td className="py-2 pr-4 font-medium text-ink">
                          {actionLabel(log.action)}
                        </td>
                        <td className="max-w-[180px] truncate py-2 pr-4 text-muted">
                          {log.email ?? '—'}
                        </td>
                        <td className="max-w-[260px] truncate py-2 font-mono text-[10.5px] text-muted/80">
                          {Object.keys(log.detail ?? {}).length
                            ? JSON.stringify(log.detail)
                            : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="mt-4 rounded-xl border border-dashed border-line/25 px-3 py-6 text-center text-xs text-muted">
                No audit events yet. Sign-ins, content changes and MFA actions will appear
                here.
              </p>
            )}
          </section>

          <AdminNotice tone="info" title="Login notifications">
            Supabase sends email on email changes and password recovery when SMTP is
            configured. New-device login alerts require an Auth Hook or a custom SMTP
            provider in the Supabase project; the app does not claim to send them without
            that configuration.
          </AdminNotice>
        </>
      )}

      {/* Recovery codes — shown once */}
      {codesOpen ? (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#02101f]/80 backdrop-blur-sm" aria-hidden="true" />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="recovery-codes-title"
            className="glass relative w-full max-w-lg rounded-3xl p-5 sm:p-6"
          >
            <span className="grid h-10 w-10 place-items-center rounded-2xl border border-emerald-400/35 bg-emerald-400/10 text-emerald-300">
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 id="recovery-codes-title" className="mt-3 font-display text-xl font-bold text-ink">
              Save these recovery codes now
            </h2>
            <p className="mt-1.5 text-xs leading-5 text-muted">
              This is the only time these codes are shown. Each one works once. Store them
              offline — a password manager or printed sheet.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-line/25 bg-page/50 p-3 font-mono text-[12.5px] text-ink">
              {generatedCodes.map((code) => (
                <span key={code}>{code}</span>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => void copyCodes()} className={buttonStyles('ghost', 'sm')}>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy all
              </button>
              <button type="button" onClick={downloadCodes} className={buttonStyles('ghost', 'sm')}>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download .txt
              </button>
            </div>

            <label className="mt-4 flex items-start gap-2 text-[11.5px] leading-5 text-muted">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-line/40 bg-page/60"
                checked={codesAcknowledged}
                onChange={(event) => setCodesAcknowledged(event.target.checked)}
              />
              I have saved these codes. I understand they will not be shown again.
            </label>

            <button
              type="button"
              onClick={() => {
                setCodesOpen(false)
                setGeneratedCodes([])
              }}
              disabled={!codesAcknowledged}
              className={cn(buttonStyles('primary', 'md'), 'mt-4 w-full')}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Done
            </button>
          </div>
        </div>
      ) : null}

      <ConfirmDialog
        open={confirmSignOutAll}
        title="Sign out every session?"
        description="This revokes all refresh tokens for the account, including this browser. You will be returned to the sign-in screen and must complete all three factors again."
        confirmLabel="Sign out everywhere"
        busy={signingOutAll}
        onCancel={() => setConfirmSignOutAll(false)}
        onConfirm={() => void signOutEverywhere()}
      />

      <ConfirmDialog
        open={Boolean(removeTarget)}
        title={`Remove ${removeTarget?.name ?? 'authenticator'}?`}
        description="If this is your last verified factor, every protected write is blocked until you enrol a new authenticator. Recovery codes can open a one-hour emergency session."
        confirmLabel="Remove authenticator"
        busy={removing}
        onCancel={() => setRemoveTarget(null)}
        onConfirm={() => void removeFactor()}
      />
    </div>
  )
}
