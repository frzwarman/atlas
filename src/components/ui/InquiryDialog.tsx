import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, Download, Globe2, LoaderCircle } from 'lucide-react'
import { destinations } from '../../data/destinations'
import {
  createInquiryAdapter, createJourneyBrief, downloadJourneyBrief, initialInquiry,
  localDateString, validateInquiry, type InquiryDraft, type InquiryErrors, type InquiryField, type InquiryResult,
} from '../../lib/inquiry'
import { Dialog } from './Dialog'

interface InquiryDialogProps {
  open: boolean
  initialDestination?: string
  onClose: () => void
}

const firstStepFields: InquiryField[] = ['destination', 'startDate', 'endDate', 'travelers', 'budget']
const secondStepFields: InquiryField[] = ['fullName', 'email', 'requirements']
const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT as string | undefined
const adapter = createInquiryAdapter({ endpoint })

export function InquiryDialog({ open, initialDestination, onClose }: InquiryDialogProps) {
  const titleId = useId()
  return (
    <Dialog open={open} onClose={onClose} labelledBy={titleId} className="atlas-inquiry-dialog">
      {open && <InquiryForm titleId={titleId} initialDestination={initialDestination} onClose={onClose} />}
    </Dialog>
  )
}

function InquiryForm({ titleId, initialDestination, onClose }: { titleId: string; initialDestination?: string; onClose: () => void }) {
  const [draft, setDraft] = useState<InquiryDraft>(() => initialInquiry(initialDestination))
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [result, setResult] = useState<InquiryResult | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLHeadingElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const fieldPrefix = useId()
  const today = localDateString()

  useEffect(() => () => abortRef.current?.abort(), [])
  useEffect(() => { if (result) statusRef.current?.focus() }, [result])

  function update(field: InquiryField, value: string) {
    setDraft((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
    setSubmitError('')
  }

  function fieldProps(field: InquiryField) {
    return {
      id: `${fieldPrefix}-${field}`, name: field, value: draft[field],
      'aria-invalid': Boolean(errors[field]),
      'aria-describedby': errors[field] ? `${fieldPrefix}-${field}-error` : undefined,
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => update(field, event.target.value),
    }
  }

  function errorFor(field: InquiryField) {
    return errors[field] ? <span className="inquiry-field-error" id={`${fieldPrefix}-${field}-error`}>{errors[field]}</span> : null
  }

  function focusField(field: InquiryField) {
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`)?.focus())
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const validation = validateInquiry(draft)
    const fields = step === 0 ? firstStepFields : [...firstStepFields, ...secondStepFields]
    const visibleErrors = Object.fromEntries(fields.filter((field) => validation[field]).map((field) => [field, validation[field]])) as InquiryErrors
    setErrors(visibleErrors)
    const firstInvalid = fields.find((field) => validation[field])
    if (firstInvalid) {
      if (step === 1 && firstStepFields.includes(firstInvalid)) setStep(0)
      focusField(firstInvalid)
      return
    }
    if (step === 0) {
      setStep(1)
      focusField('fullName')
      return
    }
    setSubmitting(true)
    setSubmitError('')
    abortRef.current = new AbortController()
    try {
      const submission = await adapter.submit(createJourneyBrief(draft), abortRef.current.signal)
      if (!abortRef.current.signal.aborted) setResult(submission)
    } catch (error) {
      if (!abortRef.current.signal.aborted) setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
    } finally {
      if (!abortRef.current?.signal.aborted) setSubmitting(false)
    }
  }

  return (
    <div className="inquiry-shell">
      <aside className="inquiry-aside">
        <span className="dialog-eyebrow">ATLAS · The world awaits</span>
        <Globe2 className="inquiry-globe" strokeWidth={0.5} aria-hidden="true" />
        <p>Every great story<br />starts with<br /><em>a little curiosity.</em></p>
        <span className="inquiry-aside-foot">Thoughtfully imagined.<br />Entirely your own.</span>
      </aside>
      <div className="inquiry-main">
        {result ? (
          <div className="inquiry-success">
            <span className="inquiry-success-mark"><Check size={24} strokeWidth={1.4} /></span>
            <span className="dialog-eyebrow">{result.status === 'sent' ? 'The first step, taken' : 'A world of possibility'}</span>
            <h2 id={titleId} ref={statusRef} tabIndex={-1}>{result.status === 'sent' ? 'Your next chapter is in motion.' : 'Your journey brief is ready.'}</h2>
            <p role="status">
              {result.status === 'sent'
                ? 'Your inquiry has been received. Keep a copy of your journey brief below.'
                : result.saved
                  ? 'Saved on this device. It has not been sent to ATLAS.'
                  : 'Your brief is ready to download. This browser could not save it, and it has not been sent to ATLAS.'}
            </p>
            <dl className="inquiry-summary">
              <div><dt>Somewhere extraordinary</dt><dd>{result.brief.destination}</dd></div>
              <div><dt>Your traveling party</dt><dd>{result.brief.travelers} {result.brief.travelers === 1 ? 'traveler' : 'travelers'}</dd></div>
              <div><dt>Your dates</dt><dd>{formatDate(result.brief.startDate)} — {formatDate(result.brief.endDate)}</dd></div>
            </dl>
            <button type="button" className="dialog-action" onClick={() => downloadJourneyBrief(result.brief)}>Download your brief <Download size={18} /></button>
            <button type="button" className="inquiry-text-button" onClick={onClose}>Keep exploring <ArrowRight size={16} /></button>
          </div>
        ) : (
          <>
            <div className="inquiry-step-label"><span className="dialog-eyebrow">Your next chapter</span><span>0{step + 1} / 02</span></div>
            <h2 id={titleId}>{step === 0 ? <>Where will<br /><em>curiosity take you?</em></> : <>A little more<br /><em>about you.</em></>}</h2>
            <p className="inquiry-intro">{step === 0 ? 'Tell us what you’re dreaming of. We’ll start with the possibilities.' : 'The details that make a journey feel like yours.'}</p>
            <div className="inquiry-progress" aria-label={`Step ${step + 1} of 2`}><span /><span className={step === 1 ? 'is-complete' : ''} /></div>
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              {step === 0 ? (
                <div className="inquiry-fields">
                  <label className="inquiry-field">
                    <span>Where would you like to go?</span>
                    <select {...fieldProps('destination')} required>
                      <option value="">Choose your destination</option>
                      {destinations.map((destination) => <option key={destination.id} value={destination.name}>{destination.name}</option>)}
                      {initialDestination && !destinations.some((destination) => destination.name === initialDestination) && <option value={initialDestination}>{initialDestination}</option>}
                      <option value="Inspire me">Inspire me — I’m open to possibilities</option>
                      <option value="Somewhere else">Somewhere else</option>
                    </select>
                    {errorFor('destination')}
                  </label>
                  <div className="inquiry-field-row">
                    <label className="inquiry-field"><span>Departure</span><input type="date" min={today} {...fieldProps('startDate')} required />{errorFor('startDate')}</label>
                    <label className="inquiry-field"><span>Return</span><input type="date" min={draft.startDate > today ? draft.startDate : today} {...fieldProps('endDate')} required />{errorFor('endDate')}</label>
                  </div>
                  <div className="inquiry-field-row">
                    <label className="inquiry-field"><span>Travelers</span><input type="number" min="1" max="50" inputMode="numeric" {...fieldProps('travelers')} required />{errorFor('travelers')}</label>
                    <label className="inquiry-field"><span>Budget per person · USD</span>
                      <select {...fieldProps('budget')} required>
                        <option value="">Select a range</option>
                        <option value="Under $3,000">Under $3,000</option>
                        <option value="$3,000–$5,000">$3,000–$5,000</option>
                        <option value="$5,000–$10,000">$5,000–$10,000</option>
                        <option value="$10,000+">$10,000+</option>
                        <option value="Let's discuss">Let’s discuss</option>
                      </select>
                      {errorFor('budget')}
                    </label>
                  </div>
                </div>
              ) : (
                <div className="inquiry-fields">
                  <label className="inquiry-field"><span>Full name</span><input type="text" autoComplete="name" placeholder="Your full name" maxLength={150} {...fieldProps('fullName')} required />{errorFor('fullName')}</label>
                  <label className="inquiry-field"><span>Email address</span><input type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} {...fieldProps('email')} required />{errorFor('email')}</label>
                  <label className="inquiry-field"><span>Anything else we should know? <small>Optional</small></span><textarea rows={3} placeholder="A special occasion, a place you’ve always dreamed of, or the way you like to travel…" maxLength={3000} {...fieldProps('requirements')} />{errorFor('requirements')}</label>
                </div>
              )}
              {submitError && <div className="inquiry-submit-error" role="alert"><p>{submitError}</p><button type="button" onClick={() => downloadJourneyBrief(createJourneyBrief(draft))}>Download your brief instead <Download size={14} /></button></div>}
              <div className="inquiry-form-actions">
                {step === 1 && <button type="button" className="inquiry-back" disabled={submitting} onClick={() => { setStep(0); setErrors({}); focusField('destination') }} aria-label="Back to journey details"><ArrowLeft size={18} /></button>}
                <button type="submit" className="dialog-action" disabled={submitting}>
                  {submitting ? <>Preparing your journey <LoaderCircle className="inquiry-spinner" size={18} /></>
                    : step === 0 ? <>A little about you <ArrowRight size={18} /></>
                      : <>{endpoint ? 'Send your inquiry' : 'Create your journey brief'} <ArrowRight size={18} /></>}
                </button>
              </div>
              <p className="inquiry-privacy">{endpoint
                ? 'Your details are used to respond to your travel inquiry.'
                : 'This preview saves your brief on this device. Your details are not sent to ATLAS. You can download a copy at the end.'}</p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

function formatDate(value: string) {
  const [year, month, day] = value.split('-').map(Number)
  return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(year, month - 1, day))
}
