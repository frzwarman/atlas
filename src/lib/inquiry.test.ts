import { describe, expect, it, vi } from 'vitest'
import { createInquiryAdapter, createJourneyBrief, initialInquiry, localDateString, validateInquiry, type InquiryDraft } from './inquiry'

const validDraft: InquiryDraft = {
  fullName: '  Maya Arif  ', email: '  maya@example.com  ', destination: 'Japan',
  startDate: '2030-04-10', endDate: '2030-04-20', travelers: '2',
  budget: '$5,000–$10,000', requirements: '  A quiet ryokan stay.  ',
}

describe('inquiry validation', () => {
  it('accepts a complete brief and a same-day return', () => {
    expect(validateInquiry(validDraft, '2030-04-10')).toEqual({})
    expect(validateInquiry({ ...validDraft, endDate: validDraft.startDate }, '2030-04-10')).toEqual({})
  })

  it('identifies missing information without marking optional notes invalid', () => {
    const errors = validateInquiry(initialInquiry(), '2030-04-10')
    expect(errors).toHaveProperty('fullName')
    expect(errors).toHaveProperty('email')
    expect(errors).toHaveProperty('destination')
    expect(errors).toHaveProperty('startDate')
    expect(errors).toHaveProperty('endDate')
    expect(errors).toHaveProperty('budget')
    expect(errors).not.toHaveProperty('requirements')
    expect(errors).not.toHaveProperty('travelers')
  })

  it('rejects calendar overflow, past departure, and reversed date ranges', () => {
    expect(validateInquiry({ ...validDraft, startDate: '2030-02-30' }, '2030-01-01').startDate).toBeTruthy()
    expect(validateInquiry(validDraft, '2030-04-11').startDate).toBeTruthy()
    expect(validateInquiry({ ...validDraft, endDate: '2030-04-09' }, '2030-04-01').endDate).toBeTruthy()
    expect(validateInquiry({ ...validDraft, endDate: 'not-a-date' }, '2030-04-01').endDate).toBeTruthy()
  })

  it.each(['0', '-2', '1.5', '51', 'abc', ''])('rejects invalid traveler count %s', (travelers) => {
    expect(validateInquiry({ ...validDraft, travelers }, '2030-04-01').travelers).toBeTruthy()
  })

  it('uses local date parts and normalizes a submitted brief', () => {
    expect(localDateString(new Date(2030, 0, 2, 23, 59))).toBe('2030-01-02')
    const brief = createJourneyBrief(validDraft)
    expect(brief.fullName).toBe('Maya Arif')
    expect(brief.email).toBe('maya@example.com')
    expect(brief.travelers).toBe(2)
    expect(brief.requirements).toBe('A quiet ryokan stay.')
  })
})

describe('inquiry delivery adapter', () => {
  const brief = createJourneyBrief(validDraft)

  it('saves locally without making a network request or claiming delivery', async () => {
    const setItem = vi.fn()
    const fetcher = vi.fn()
    const result = await createInquiryAdapter({ storage: { setItem }, fetcher }).submit(brief)
    expect(result).toEqual({ status: 'local', saved: true, brief })
    expect(setItem).toHaveBeenCalledWith('atlas:journey-brief', JSON.stringify(brief))
    expect(fetcher).not.toHaveBeenCalled()
  })

  it('keeps the brief downloadable when browser storage is unavailable', async () => {
    const setItem = vi.fn(() => { throw new Error('Quota exceeded') })
    expect(await createInquiryAdapter({ storage: { setItem } }).submit(brief)).toEqual({ status: 'local', saved: false, brief })
    expect(await createInquiryAdapter({ storage: null }).submit(brief)).toEqual({ status: 'local', saved: false, brief })
  })

  it('marks an inquiry sent only after explicit receipt from the endpoint', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(new Response(JSON.stringify({ received: true }), { status: 200 }))
    const result = await createInquiryAdapter({ endpoint: '/api/inquiries', fetcher }).submit(brief)
    expect(result.status).toBe('sent')
    expect(fetcher).toHaveBeenCalledWith('/api/inquiries', expect.objectContaining({ method: 'POST', body: JSON.stringify(brief) }))
  })

  it('does not report delivery after a network error, HTTP failure, or missing acknowledgement', async () => {
    const fetcher = vi.fn<typeof fetch>()
    const adapter = createInquiryAdapter({ endpoint: '/api/inquiries', fetcher })
    fetcher.mockRejectedValueOnce(new Error('Offline'))
    await expect(adapter.submit(brief)).rejects.toThrow('Offline')
    fetcher.mockResolvedValueOnce(new Response('{}', { status: 503 }))
    await expect(adapter.submit(brief)).rejects.toThrow('could not be sent')
    fetcher.mockResolvedValueOnce(new Response('{}', { status: 200 }))
    await expect(adapter.submit(brief)).rejects.toThrow('could not confirm receipt')
  })
})
