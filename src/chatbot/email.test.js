import { describe, expect, it } from 'vitest'
import { isValidEmail, sendLead } from './email.js'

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
    expect(await sendLead('', 'mom@example.com')).toBe(false)
  })
})
