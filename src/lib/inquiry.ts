export interface InquiryDraft {
  fullName: string
  email: string
  destination: string
  startDate: string
  endDate: string
  travelers: string
  budget: string
  requirements: string
}

export type InquiryField = keyof InquiryDraft
export type InquiryErrors = Partial<Record<InquiryField, string>>

export interface JourneyBrief {
  version: 1
  createdAt: string
  fullName: string
  email: string
  destination: string
  startDate: string
  endDate: string
  travelers: number
  budget: string
  requirements: string
}

export type InquiryResult =
  | { status: 'sent'; brief: JourneyBrief }
  | { status: 'local'; brief: JourneyBrief; saved: boolean }

export interface InquiryAdapter {
  submit(brief: JourneyBrief, signal?: AbortSignal): Promise<InquiryResult>
}

export const initialInquiry = (destination = ''): InquiryDraft => ({
  fullName: '', email: '', destination, startDate: '', endDate: '',
  travelers: '2', budget: '', requirements: '',
})

export function localDateString(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
}

export function validateInquiry(draft: InquiryDraft, today = localDateString()): InquiryErrors {
  const errors: InquiryErrors = {}
  if (draft.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!draft.destination.trim()) errors.destination = 'Choose a destination, or let us inspire you.'
  if (!isValidDate(draft.startDate)) errors.startDate = 'Choose a valid departure date.'
  else if (draft.startDate < today) errors.startDate = 'Your departure date must be today or later.'
  if (!isValidDate(draft.endDate)) errors.endDate = 'Choose a valid return date.'
  else if (isValidDate(draft.startDate) && draft.endDate < draft.startDate) errors.endDate = 'Your return date must be on or after departure.'
  const travelers = Number(draft.travelers)
  if (!/^\d+$/.test(draft.travelers) || !Number.isInteger(travelers) || travelers < 1 || travelers > 50) {
    errors.travelers = 'Choose between 1 and 50 travelers.'
  }
  if (!draft.budget) errors.budget = 'Select an estimated budget, or choose “Let’s discuss”.'
  if (draft.requirements.length > 3000) errors.requirements = 'Please keep your notes under 3,000 characters.'
  return errors
}

export function createJourneyBrief(draft: InquiryDraft): JourneyBrief {
  return {
    version: 1, createdAt: new Date().toISOString(),
    fullName: draft.fullName.trim(), email: draft.email.trim(),
    destination: draft.destination.trim(), startDate: draft.startDate, endDate: draft.endDate,
    travelers: Number(draft.travelers), budget: draft.budget, requirements: draft.requirements.trim(),
  }
}

/**
 * The frontend never implies delivery without a configured endpoint.
 * A production endpoint must validate the brief and return { received: true }
 * only after durably accepting it. Supabase, a CRM, or an email service can
 * be connected behind that endpoint without changing the form.
 */
export function createInquiryAdapter(options: {
  endpoint?: string
  storage?: Pick<Storage, 'setItem'> | null
  fetcher?: typeof fetch
} = {}): InquiryAdapter {
  return {
    async submit(brief, signal) {
      if (options.endpoint) {
        const response = await (options.fetcher ?? fetch)(options.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(brief),
          signal,
        })
        if (!response.ok) throw new Error('Your brief could not be sent. Please try again, or download a copy.')
        const confirmation: unknown = await response.json()
        if (!confirmation || typeof confirmation !== 'object' || !('received' in confirmation) || confirmation.received !== true) {
          throw new Error('We could not confirm receipt. Your brief has not been marked as sent.')
        }
        return { status: 'sent', brief }
      }
      let saved = false
      try {
        const storage = options.storage === undefined
          ? typeof window === 'undefined' ? null : window.localStorage
          : options.storage
        if (storage) {
          storage.setItem('atlas:journey-brief', JSON.stringify(brief))
          saved = true
        }
      } catch {
        // Private browsing and a full storage quota must not block a download.
      }
      return { status: 'local', brief, saved }
    },
  }
}

export function downloadJourneyBrief(brief: JourneyBrief): void {
  const blob = new Blob([JSON.stringify(brief, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `atlas-journey-${brief.destination.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'brief'}.json`
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
