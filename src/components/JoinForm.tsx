import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Loader2,
  Send,
} from 'lucide-react'
import {
  ApplicationError,
  isApplicationConfigured,
  submitApplication,
} from '../lib/application'
import type { ApplicationPayload } from '../lib/application'
import { EASE } from '../lib/motion'
import type { Route } from '../hooks/useHashRoute'

type FieldName = keyof ApplicationPayload
type FieldErrors = Partial<Record<FieldName, string>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const ACADEMIC_YEARS = [
  'First year',
  'Second year',
  'Third year',
  'Fourth year',
  'Fifth year',
  'Other',
]

const PREFERRED_TEAMS = [
  'Logic Team',
  'Research Team',
  'Relations Team',
  'Media Team',
  'No preference yet',
]

const EMPTY_FORM: ApplicationPayload = {
  fullName: '',
  universityId: '',
  email: '',
  phone: '',
  major: '',
  academicYear: '',
  preferredTeam: '',
  motivation: '',
  skills: '',
}

const FIELD_ORDER: FieldName[] = [
  'fullName',
  'universityId',
  'email',
  'phone',
  'major',
  'academicYear',
  'preferredTeam',
  'motivation',
  'skills',
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const fieldId = (field: FieldName) => `apply-${field}`

const validate = (values: ApplicationPayload): FieldErrors => {
  const errors: FieldErrors = {}
  const id = values.universityId.trim()
  const phoneDigits = values.phone.replace(/\D/g, '')

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.'
  }
  if (!id) {
    errors.universityId = 'Enter your university ID.'
  } else if (!/^[A-Za-z0-9/-]{3,20}$/.test(id)) {
    errors.universityId = 'Use letters, numbers, or dashes only.'
  }
  if (!values.email.trim()) {
    errors.email = 'Enter your university email.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.phone.trim()) {
    errors.phone = 'Enter your phone number.'
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid phone number with 7–15 digits.'
  }
  if (!values.major.trim()) {
    errors.major = 'Enter your major.'
  }
  if (!values.academicYear) {
    errors.academicYear = 'Select your academic year.'
  }
  if (!values.preferredTeam) {
    errors.preferredTeam = 'Select a preferred team.'
  }
  if (values.motivation.trim().length < 10) {
    errors.motivation = 'Tell us a little more — at least 10 characters.'
  }
  if (values.skills.trim().length < 10) {
    errors.skills = 'Tell us a little more — at least 10 characters.'
  }

  return errors
}

interface JoinFormProps {
  navigate: (route: Route) => void
}

export function JoinForm({ navigate }: JoinFormProps) {
  const [values, setValues] = useState<ApplicationPayload>(EMPTY_FORM)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [submitted, setSubmitted] = useState<{ name: string; email: string } | null>(null)

  const update = (field: FieldName, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => {
      if (!previous[field]) return previous
      const next = { ...previous }
      delete next[field]
      return next
    })
    if (status === 'error') {
      setStatus('idle')
      setServerError('')
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'submitting') return

    const nextErrors = validate(values)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus('idle')
      setServerError('')
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field])
      if (firstInvalid) {
        window.requestAnimationFrame(() => {
          document.getElementById(fieldId(firstInvalid))?.focus()
        })
      }
      return
    }

    setErrors({})
    setStatus('submitting')
    setServerError('')

    try {
      await submitApplication(values, honeypot)
      setSubmitted({ name: values.fullName.trim(), email: values.email.trim() })
      setStatus('success')
      setHoneypot('')
    } catch (error) {
      setStatus('error')
      setServerError(
        error instanceof ApplicationError
          ? error.message
          : 'Something went wrong while sending your application. Please try again.',
      )
    }
  }

  const resetForm = () => {
    setValues(EMPTY_FORM)
    setErrors({})
    setStatus('idle')
    setServerError('')
    setHoneypot('')
    setSubmitted(null)
  }

  const inputClass = (field: FieldName) =>
    `field ${errors[field] ? 'field-invalid' : ''}`

  if (status === 'success' && submitted) {
    const firstName = submitted.name.split(/\s+/)[0]

    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="grain relative overflow-hidden rounded-[2rem] border border-espresso/10 bg-ivory p-7 shadow-card sm:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-caramel/15 blur-3xl"
        />
        <div className="relative flex flex-col items-center text-center">
          <motion.span
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-caramel/25 bg-caramel/10 text-caramel-dark"
          >
            <CheckCircle2 className="h-8 w-8" strokeWidth={1.6} />
          </motion.span>
          <span className="eyebrow mt-6">Application received</span>
          <h2 className="mt-4 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-semibold text-espresso">
            Thank you, {firstName}.
          </h2>
          <p className="mt-3 max-w-md text-[14px] leading-8 text-ink/60">
            Your application is in. We will review it and reach out at{' '}
            <span className="font-medium text-espresso">{submitted.email}</span>.
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <button type="button" onClick={resetForm} className="btn-primary">
              Submit another application
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn-secondary group"
            >
              Back to Home
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
          <p className="mt-7 max-w-md text-[11px] leading-6 text-ink/40">
            Your details were sent over a secure connection and are stored only
            for the Spectrum leadership team to review your application.
          </p>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="grain relative overflow-hidden rounded-[2rem] border border-espresso/10 bg-ivory p-6 shadow-card sm:p-8 lg:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-caramel/10 blur-3xl"
      />
      <div className="relative">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-espresso/10 pb-6">
          <div>
            <span className="eyebrow">Application</span>
            <h2 className="mt-4 font-display text-[clamp(1.5rem,2.6vw,2rem)] font-semibold text-espresso">
              Membership Application
            </h2>
            <p className="mt-2 max-w-lg text-[13px] leading-7 text-ink/55">
              Fill in the details below. Required fields are marked with an
              asterisk.
            </p>
          </div>
          <span className="badge-pill shrink-0">
            <Clock3 className="h-3.5 w-3.5 text-caramel-dark" strokeWidth={1.7} />
            About 5 minutes
          </span>
        </div>

        {import.meta.env.DEV && !isApplicationConfigured && (
          <div className="mt-6 rounded-2xl border border-caramel/25 bg-caramel/[0.06] px-4 py-3 text-[11px] leading-6 text-ink/60">
            <span className="font-semibold text-espresso">Developer setup:</span>{' '}
            add{' '}
            <code className="rounded bg-white/60 px-1.5 py-0.5 font-latin text-[10px]">
              VITE_APPLICATION_ENDPOINT
            </code>{' '}
            to <code className="font-latin text-[10px]">.env.local</code> to deliver
            applications.
          </div>
        )}

        {status === 'error' && serverError && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-[#A8452F]/25 bg-[#A8452F]/[0.06] px-4 py-3.5 text-[12px] leading-6 text-[#7F3424]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.8} />
            <div>
              <p className="font-semibold">Application not sent</p>
              <p>{serverError}</p>
            </div>
          </div>
        )}

        <form noValidate onSubmit={handleSubmit} className="mt-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <FieldShell
              id={fieldId('fullName')}
              label="Full Name"
              error={errors.fullName}
            >
              <input
                id={fieldId('fullName')}
                name="fullName"
                type="text"
                autoComplete="name"
                maxLength={120}
                placeholder="Your full name"
                value={values.fullName}
                onChange={(event) => update('fullName', event.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? `${fieldId('fullName')}-error` : undefined}
                className={inputClass('fullName')}
              />
            </FieldShell>

            <FieldShell
              id={fieldId('universityId')}
              label="University ID"
              error={errors.universityId}
            >
              <input
                id={fieldId('universityId')}
                name="universityId"
                type="text"
                autoComplete="off"
                maxLength={20}
                placeholder="e.g. 20231234"
                value={values.universityId}
                onChange={(event) => update('universityId', event.target.value)}
                aria-invalid={Boolean(errors.universityId)}
                aria-describedby={errors.universityId ? `${fieldId('universityId')}-error` : undefined}
                className={inputClass('universityId')}
              />
            </FieldShell>

            <FieldShell
              id={fieldId('email')}
              label="University Email"
              error={errors.email}
              hint="Use your university address if you have one."
            >
              <input
                id={fieldId('email')}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                maxLength={160}
                placeholder="name@bau.edu.jo"
                value={values.email}
                onChange={(event) => update('email', event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${fieldId('email')}-error` : undefined}
                className={inputClass('email')}
              />
            </FieldShell>

            <FieldShell
              id={fieldId('phone')}
              label="Phone Number"
              error={errors.phone}
              hint="Include your country code if you are outside Jordan."
            >
              <input
                id={fieldId('phone')}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={24}
                placeholder="+962 7X XXX XXXX"
                value={values.phone}
                onChange={(event) => update('phone', event.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? `${fieldId('phone')}-error` : undefined}
                className={inputClass('phone')}
              />
            </FieldShell>

            <FieldShell id={fieldId('major')} label="Major" error={errors.major}>
              <input
                id={fieldId('major')}
                name="major"
                type="text"
                autoComplete="off"
                maxLength={120}
                placeholder="e.g. Software Engineering"
                value={values.major}
                onChange={(event) => update('major', event.target.value)}
                aria-invalid={Boolean(errors.major)}
                aria-describedby={errors.major ? `${fieldId('major')}-error` : undefined}
                className={inputClass('major')}
              />
            </FieldShell>

            <FieldShell
              id={fieldId('academicYear')}
              label="Academic Year"
              error={errors.academicYear}
            >
              <div className="relative">
                <select
                  id={fieldId('academicYear')}
                  name="academicYear"
                  value={values.academicYear}
                  onChange={(event) => update('academicYear', event.target.value)}
                  aria-invalid={Boolean(errors.academicYear)}
                  aria-describedby={errors.academicYear ? `${fieldId('academicYear')}-error` : undefined}
                  className={`${inputClass('academicYear')} appearance-none pr-11`}
                >
                  <option value="">Select your year</option>
                  {ACADEMIC_YEARS.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
                  strokeWidth={1.8}
                />
              </div>
            </FieldShell>

            <FieldShell
              id={fieldId('preferredTeam')}
              label="Preferred Team / Department"
              error={errors.preferredTeam}
              className="sm:col-span-2"
            >
              <div className="relative">
                <select
                  id={fieldId('preferredTeam')}
                  name="preferredTeam"
                  value={values.preferredTeam}
                  onChange={(event) => update('preferredTeam', event.target.value)}
                  aria-invalid={Boolean(errors.preferredTeam)}
                  aria-describedby={errors.preferredTeam ? `${fieldId('preferredTeam')}-error` : undefined}
                  className={`${inputClass('preferredTeam')} appearance-none pr-11`}
                >
                  <option value="">Select a team</option>
                  {PREFERRED_TEAMS.map((team) => (
                    <option key={team} value={team}>
                      {team}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
                  strokeWidth={1.8}
                />
              </div>
            </FieldShell>

            <FieldShell
              id={fieldId('motivation')}
              label="Why do you want to join Spectrum?"
              error={errors.motivation}
              className="sm:col-span-2"
            >
              <textarea
                id={fieldId('motivation')}
                name="motivation"
                rows={4}
                maxLength={1200}
                placeholder="Tell us what draws you to Spectrum and what you hope to gain."
                value={values.motivation}
                onChange={(event) => update('motivation', event.target.value)}
                aria-invalid={Boolean(errors.motivation)}
                aria-describedby={errors.motivation ? `${fieldId('motivation')}-error` : undefined}
                className={`${inputClass('motivation')} min-h-[120px] leading-7`}
              />
            </FieldShell>

            <FieldShell
              id={fieldId('skills')}
              label="What skills or experience can you bring to the team?"
              error={errors.skills}
              className="sm:col-span-2"
            >
              <textarea
                id={fieldId('skills')}
                name="skills"
                rows={4}
                maxLength={1200}
                placeholder="Share your strengths, projects, or experience — formal or informal."
                value={values.skills}
                onChange={(event) => update('skills', event.target.value)}
                aria-invalid={Boolean(errors.skills)}
                aria-describedby={errors.skills ? `${fieldId('skills')}-error` : undefined}
                className={`${inputClass('skills')} min-h-[120px] leading-7`}
              />
            </FieldShell>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
            >
              <label htmlFor="apply-company">Company</label>
              <input
                id="apply-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-espresso/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-sm text-[11px] leading-6 text-ink/45">
              Your application goes directly to the Spectrum leadership team. We
              never share your details.
            </p>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary group w-full shrink-0 sm:w-auto"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} />
                  Sending application…
                </>
              ) : (
                <>
                  Submit Application
                  <Send
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function FieldShell({
  id,
  label,
  error,
  hint,
  className = '',
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        <span aria-hidden="true" className="ml-0.5 text-caramel-dark">
          *
        </span>
        <span className="sr-only"> (required)</span>
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[11px] font-medium text-[#A8452F]">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-[11px] text-ink/40">{hint}</p>
      ) : null}
    </div>
  )
}
