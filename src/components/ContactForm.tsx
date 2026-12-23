import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle, RotateCcw } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { budgets, projectTypes, timelines } from '../data/content'
import { site } from '../data/site'
import { deliveryMode, submitInquiry, SubmitError, type InquiryPayload } from '../lib/contact'

type Errors = Partial<Record<keyof InquiryPayload, string>>
type Status = 'idle' | 'submitting' | 'sent' | 'mailto' | 'error'

const empty: InquiryPayload = {
  name: '',
  email: '',
  phone: '',
  company: '',
  projectType: '',
  description: '',
  budget: '',
  timeline: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_DESC = 30

function validate(v: InquiryPayload): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email address doesn’t look right.'
  const digits = v.phone.replace(/\D/g, '')
  if (!v.phone.trim()) e.phone = 'Please add a phone or WhatsApp number.'
  else if (!/^\+?[\d\s()-]+$/.test(v.phone.trim()) || digits.length < 10 || digits.length > 15)
    e.phone = 'Enter a valid number (10–15 digits, country code optional).'
  if (!v.projectType) e.projectType = 'Choose the type of project.'
  if (v.description.trim().length < MIN_DESC)
    e.description = `Please describe your project in a little more detail (at least ${MIN_DESC} characters).`
  if (!v.budget) e.budget = 'Select an estimated budget.'
  if (!v.timeline) e.timeline = 'Select an expected timeline.'
  return e
}

export function ContactForm() {
  const [values, setValues] = useState<InquiryPayload>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const inFlight = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)
  const [params] = useSearchParams()

  // Pre-select project type when arriving from a service card (?type=…)
  const typeParam = params.get('type')
  useEffect(() => {
    if (typeParam && projectTypes.includes(typeParam)) {
      setValues((v) => ({ ...v, projectType: typeParam }))
      setErrors((e) => ({ ...e, projectType: undefined }))
    }
  }, [typeParam])

  const set = <K extends keyof InquiryPayload>(key: K, value: InquiryPayload[K]) => {
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (inFlight.current) return // prevent duplicate submissions

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    if (honeypot) {
      setStatus('sent') // silently drop bot submissions
      return
    }

    inFlight.current = true
    setStatus('submitting')
    setServerError('')
    try {
      const trimmed = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()])) as unknown as InquiryPayload
      const result = await submitInquiry(trimmed)
      setStatus(result)
    } catch (err) {
      setServerError(err instanceof SubmitError ? err.message : 'Something went wrong. Please try again.')
      setStatus('error')
    } finally {
      inFlight.current = false
    }
  }

  const reset = () => {
    setValues(empty)
    setErrors({})
    setStatus('idle')
  }

  const done = status === 'sent' || status === 'mailto'

  return (
    <div className="relative overflow-hidden rounded-[22px] border border-line bg-bg-2 p-6 sm:p-9">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[520px] flex-col items-center justify-center text-center"
            role="status"
            aria-live="polite"
          >
            <span className="grid size-16 place-items-center rounded-full bg-accent-soft text-accent-ink">
              <CircleCheck size={30} strokeWidth={1.75} />
            </span>
            {status === 'sent' ? (
              <>
                <h3 className="mt-7 text-[26px] font-semibold tracking-[-0.02em]">
                  Thanks{values.name ? `, ${values.name.trim().split(' ')[0]}` : ''}. Your inquiry is in.
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
                  I'll review your project details and get back to you at{' '}
                  <span className="text-fg">{values.email || 'your email'}</span>.
                </p>
              </>
            ) : (
              <>
                <h3 className="mt-7 text-[26px] font-semibold tracking-[-0.02em]">Almost there.</h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
                  Your email app should have opened with your inquiry ready to send. Just press send. If nothing opened,
                  email me directly at{' '}
                  <a href={`mailto:${site.email}`} className="text-fg underline underline-offset-4">
                    {site.email}
                  </a>
                  .
                </p>
              </>
            )}
            <button
              onClick={reset}
              className="mt-8 inline-flex items-center gap-2 text-[14px] text-muted transition-colors hover:text-fg"
            >
              <RotateCcw size={14} /> Send another inquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-labelledby="inquiry-title"
          >
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <h3 id="inquiry-title" className="text-[20px] font-semibold tracking-[-0.02em]">
                  Project inquiry
                </h3>
                <p className="mt-1 text-[14px] text-muted">Fields marked * are required.</p>
              </div>
              {import.meta.env.DEV && (
                <span className="hidden rounded-md border border-dashed border-line-strong px-2 py-1 font-mono text-[11px] text-subtle sm:inline">
                  dev · delivery: {deliveryMode}
                </span>
              )}
            </div>

            {/* honeypot */}
            <div className="absolute left-[-9999px]" aria-hidden>
              <label>
                Leave this empty
                <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" required error={errors.name}>
                {(p) => (
                  <input {...p} name="name" autoComplete="name" value={values.name} onChange={(e) => set('name', e.target.value)} placeholder="Your name" />
                )}
              </Field>
              <Field label="Email address" required error={errors.email}>
                {(p) => (
                  <input {...p} name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={(e) => set('email', e.target.value)} placeholder="you@company.com" />
                )}
              </Field>
              <Field label="Phone / WhatsApp" required error={errors.phone}>
                {(p) => (
                  <input {...p} name="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+91 98XXX XXXXX" />
                )}
              </Field>
              <Field label="Business / company" hint="Optional" error={errors.company}>
                {(p) => (
                  <input {...p} name="company" autoComplete="organization" value={values.company} onChange={(e) => set('company', e.target.value)} placeholder="Company name" />
                )}
              </Field>
            </div>

            <fieldset className="mt-6" aria-describedby={errors.projectType ? 'projectType-error' : undefined}>
              <legend className="mb-2.5 text-[14px] font-medium">
                Project type <span className="text-accent-ink">*</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {projectTypes.map((t) => {
                  const checked = values.projectType === t
                  return (
                    <label
                      key={t}
                      className={`cursor-pointer select-none rounded-full border px-3.5 py-2 text-[13.5px] transition-all has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-ink ${
                        checked
                          ? 'border-accent bg-accent text-accent-fg'
                          : 'border-line-strong text-muted hover:border-subtle hover:text-fg'
                      }`}
                    >
                      <input
                        type="radio"
                        name="projectType"
                        value={t}
                        checked={checked}
                        onChange={() => set('projectType', t)}
                        className="sr-only"
                        aria-invalid={!!errors.projectType}
                      />
                      {t}
                    </label>
                  )
                })}
              </div>
              <ErrorText id="projectType-error" msg={errors.projectType} />
            </fieldset>

            <div className="mt-6">
              <Field label="Project description" required error={errors.description}>
                {(p) => (
                  <textarea
                    {...p}
                    name="description"
                    rows={5}
                    value={values.description}
                    onChange={(e) => set('description', e.target.value)}
                    placeholder="What are you building, who is it for, and what problem should it solve? Mention any must-have features."
                    className={`${p.className} resize-y`}
                  />
                )}
              </Field>
              <p className="mt-1.5 text-right font-mono text-[11px] text-subtle">
                {values.description.trim().length < MIN_DESC
                  ? `${values.description.trim().length}/${MIN_DESC} min`
                  : `${values.description.trim().length} characters`}
              </p>
            </div>

            <div className="mt-2 grid gap-5 sm:grid-cols-2">
              <Field label="Estimated budget" required error={errors.budget}>
                {(p) => (
                  <select {...p} name="budget" value={values.budget} onChange={(e) => set('budget', e.target.value)}>
                    <option value="" disabled>
                      Select a range
                    </option>
                    {budgets.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                )}
              </Field>
              <Field label="Expected timeline" required error={errors.timeline}>
                {(p) => (
                  <select {...p} name="timeline" value={values.timeline} onChange={(e) => set('timeline', e.target.value)}>
                    <option value="" disabled>
                      Select a timeline
                    </option>
                    {timelines.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                )}
              </Field>
            </div>

            <AnimatePresence>
              {status === 'error' && serverError && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  role="alert"
                  className="mt-6 flex gap-3 rounded-xl border border-red-400/30 bg-red-400/[0.08] p-4 text-[14px] text-red-300 [[data-theme=light]_&]:text-red-700"
                >
                  <CircleAlert size={18} className="mt-0.5 shrink-0" />
                  <span>{serverError}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={status === 'submitting'}
              aria-busy={status === 'submitting'}
              className="group mt-8 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-accent text-[15px] font-semibold text-accent-fg transition-all hover:bg-[#c6ff52] disabled:cursor-wait disabled:opacity-70"
            >
              {status === 'submitting' ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" /> Sending inquiry…
                </>
              ) : (
                <>
                  Send Project Inquiry
                  <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
            <p className="mt-4 text-center text-[12.5px] text-subtle">
              Your details are only used to respond to your inquiry.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ── field helpers ───────────────────────────────────────── */

interface ControlProps {
  id: string
  className: string
  'aria-invalid': boolean
  'aria-describedby'?: string
  'aria-required'?: boolean
}

function Field({
  label,
  required,
  hint,
  error,
  children,
}: {
  label: string
  required?: boolean
  hint?: string
  error?: string
  children: (p: ControlProps) => ReactNode
}) {
  const id = useId()
  const errId = `${id}-error`
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-[14px] font-medium">
        <span>
          {label} {required && <span className="text-accent-ink">*</span>}
        </span>
        {hint && <span className="text-[12px] font-normal text-subtle">{hint}</span>}
      </label>
      {children({
        id,
        className: 'input',
        'aria-invalid': !!error,
        'aria-describedby': error ? errId : undefined,
        'aria-required': required || undefined,
      })}
      <ErrorText id={errId} msg={error} />
    </div>
  )
}

function ErrorText({ id, msg }: { id: string; msg?: string }) {
  return (
    <AnimatePresence initial={false}>
      {msg && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-1.5 overflow-hidden text-[13px] text-red-400 [[data-theme=light]_&]:text-red-600"
        >
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  )
}
