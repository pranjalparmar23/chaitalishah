import { describe, expect, it } from 'vitest'
import { buildSummary, isValidEmail, sendLead } from './email.js'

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

  it('sends nothing when no endpoint is configured', async () => {
    expect(await sendLead('', { email: 'mom@example.com' })).toBe(false)
  })

  it('builds a readable summary for Chaitali', () => {
    const text = buildSummary('mom@example.com', [
      { kind: 'q', text: 'Find the right programme', topic: 'programme' },
      { kind: 'q', text: 'my daughter is 4', topic: 'programme' },
      { kind: 'rec', age: 'my daughter is 4', titles: ['Right Brainy Tots®'] },
      { kind: 'q', text: 'what are the fees', topic: 'pricing' },
    ])
    expect(text).toContain('Visitor: mom@example.com')
    expect(text).toContain('Topics: Finding the right programme, Fees')
    expect(text).toContain('2. my daughter is 4')
    expect(text).toContain('Recommended for "my daughter is 4": Right Brainy Tots®')
  })
})
