import { afterEach, describe, expect, it, vi } from 'vitest'
import { buildReport, interpretReply, isValidEmail, parseContact, sendLead } from './email.js'
import { emailAsk, toText } from './answers.js'

afterEach(() => vi.unstubAllGlobals())

describe('chat email step', () => {
  it('accepts normal addresses', () => {
    expect(isValidEmail('mom@example.com')).toBe(true)
    expect(isValidEmail('  a.b+c@mail.co.in ')).toBe(true)
  })

  it('rejects things that are not an email', () => {
    for (const bad of ['', 'hello', 'a@b', 'a@b.c', '@x.com', 'a b@x.com', 'a@@x.com']) {
      expect(isValidEmail(bad)).toBe(false)
    }
  })

  it('the chat asks for a phone number or an email and offers no way to skip', () => {
    const text = toText(emailAsk(true))
    expect(text).toMatch(/phone number or email/i)
    expect(text).not.toMatch(/skip/i)
  })

  it('takes an email or a phone number as the way to reach the visitor', () => {
    expect(parseContact(' Mom@Example.com ')).toEqual({ kind: 'email', value: 'Mom@Example.com' })
    expect(parseContact('98765 43210')).toEqual({ kind: 'phone', value: '9876543210' })
    expect(parseContact('+91 79779-43995')).toEqual({ kind: 'phone', value: '+917977943995' })
    expect(parseContact('(022) 2345 6789')).toEqual({ kind: 'phone', value: '02223456789' })
  })

  it('rejects anything that is neither', () => {
    for (const bad of ['', 'hello', '12345', '1234567890123456', '0000000000', '98765abc43', 'a@b', '+', '987-65']) {
      expect(parseContact(bad), bad).toBe(null)
    }
  })

  it('sends nothing when no endpoint is configured', async () => {
    expect(await sendLead('', { email: 'mom@example.com' })).toEqual({ ok: false, reason: 'off' })
  })

  it('does not treat a FormSubmit "needs activation" reply as sent', () => {
    const body = JSON.stringify({ success: 'false', message: "This form needs Activation. We've sent you an email" })
    expect(interpretReply(200, body)).toEqual({ ok: false, reason: 'activation' })
    expect(interpretReply(200, JSON.stringify({ success: 'true', message: 'sent' }))).toEqual({ ok: true })
    expect(interpretReply(200, JSON.stringify({ success: true }))).toEqual({ ok: true })
    expect(interpretReply(500, 'oops')).toEqual({ ok: false, reason: 'rejected' })
    expect(interpretReply(200, 'ok')).toEqual({ ok: true })
  })

  it('waits for a slow form service instead of reporting a failure', async () => {
    const slow = () =>
      new Promise((resolve) =>
        setTimeout(() => resolve({ status: 200, text: async () => JSON.stringify({ success: 'true' }) }), 60),
      )
    vi.stubGlobal('fetch', vi.fn(slow))
    expect(await sendLead('https://example.test/f', { email: 'mom@example.com' }, { timeoutMs: 500 })).toEqual({ ok: true })
  })

  it('reports a timeout, not a failure, when the service never answers in time', async () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))
    expect(await sendLead('https://example.test/f', { email: 'mom@example.com' }, { timeoutMs: 30 })).toEqual({
      ok: false,
      reason: 'timeout',
    })
  })

  it('reports a network error as a failure', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('offline'))))
    expect(await sendLead('https://example.test/f', { email: 'mom@example.com' })).toEqual({ ok: false, reason: 'network' })
  })

  it('builds a summary and the full conversation for Chaittali', () => {
    const events = [
      { kind: 'q', text: 'Find the right programme', topic: 'programme' },
      { kind: 'q', text: 'my daughter is 4', topic: 'programme' },
      { kind: 'rec', age: 'my daughter is 4', titles: ['Right Brainy Tots®'] },
      { kind: 'q', text: 'what are the fees', topic: 'pricing' },
      { kind: 'q', text: 'is the food vegetarian', topic: 'fallback' },
    ]
    const chat = [
      { who: 'b', text: 'Hi, I’m the Brainy Tots assistant' },
      { who: 'u', text: 'Find the right programme' },
      { who: 'b', text: 'How old is your child?' },
    ]
    const { summary, conversation, fields } = buildReport('mom@example.com', events, chat)
    expect(Object.keys(fields)).toEqual(['Questions asked', 'Topics', 'What they asked', 'Programme suggested', 'Could not answer', 'Notes', 'Full conversation'])
    expect(fields['Full conversation']).toBe(conversation)
    expect(summary).toContain('Visitor: mom@example.com')
    expect(summary).toContain('Questions asked: 4')
    expect(summary).toContain('Topics: Finding the right programme, Fees and joining')
    expect(summary).toContain('2. my daughter is 4')
    expect(summary).toContain('For "my daughter is 4": Right Brainy Tots®')
    expect(summary).toContain('Could not answer: "is the food vegetarian"')
    expect(summary).toContain('Asked about fees or joining. Was shown the booking link.')
    expect(conversation).toBe(
      'Assistant: Hi, I’m the Brainy Tots assistant\n\nVisitor: Find the right programme\n\nAssistant: How old is your child?',
    )
  })
})
