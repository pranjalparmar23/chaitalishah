import { describe, expect, it } from 'vitest'
import { respond } from './engine.js'
import { getAnswer, toText, welcome } from './answers.js'
import { AGE_CHIPS } from './programmes.js'

// Plays a whole chat: each line is typed in turn, and the topic of each answer is returned.
function chat(lines) {
  let state = { mode: 'normal' }
  return lines.map((line) => {
    const r = respond(state, line)
    state = { mode: r.mode }
    return r
  })
}
const ids = (lines) => chat(lines).map((r) => r.id)
const text = (r) => toText(getAnswer(r.id, r.data))

describe('single messages that need more than a keyword', () => {
  it.each([
    ['my baby is 6 months old', 'recommend', /Early Brain Development/],
    ['my son is 5', 'recommend', /Right Brainy Tots/],
    ['I have a 4 year old daughter', 'recommend', /Right Brainy Tots/],
    ['she is 18 months', 'recommend', /Early Brain Development/],
    ['my daughter is 9', 'recommend', /Smart Skills Accelerator/],
    ['I am pregnant', 'recommend', /Prepare together/],
    ['expecting', 'recommend', /Prepare together/],
    ['newborn', 'recommend', /Early Brain Development/],
    ['I have a 15 year old', 'recommend', /outside the ages/],
    ['my son is 11', 'recommend', /outside the ages I know about \(pregnancy to 9 years\)/],
    ['my daughter is 9', 'recommend', /Smart Skills Accelerator/],
  ])('%s', (message, id, wording) => {
    const r = chat([message])[0]
    expect(r.id).toBe(id)
    expect(text(r)).toMatch(wording)
  })

  it('does not mistake other numbers for an age', () => {
    expect(ids(['what is the 15 minute ritual'])).toEqual(['method'])
    expect(ids(['tell me about the 7 pillars'])).toEqual(['pillars'])
    expect(ids(['the 0-9 months series'])).toEqual(['series'])
    expect(ids(['I have 2 kids'])).toEqual(['fallback'])
  })

  it('answers a question about age instead of recommending', () => {
    expect(ids(['my 2 year old, when should I start?'])).toEqual(['start'])
    expect(ids(['my baby is 6 months old, what do parents say'])).toEqual(['reviews'])
  })

  it('offers the second topic of a two-part question', () => {
    const r = chat(['what are the 7 pillars and how do I book a call'])[0]
    expect(r.id).toBe('pillars')
    expect(r.also).toBe('call')
  })

  it('gives exactly one answer per message', () => {
    for (const line of ['hi', 'hi, 7 pillars', 'what is the price', 'asdf', 'my son is 5']) {
      expect(chat([line])).toHaveLength(1)
    }
  })
})

describe('conversations over several messages', () => {
  it('asks the age, then recommends', () => {
    expect(ids(['Find the right programme', '4 years'])).toEqual(['programme', 'recommend'])
    expect(chat(['Find the right programme', 'my son is 5'])[1].mode).toBe('normal')
  })

  it('understands every age button after "Find the right programme"', () => {
    for (const label of AGE_CHIPS) {
      const out = chat(['Find the right programme', label])
      expect(out[1].id, label).toBe('recommend')
    }
  })

  it('asks again when the age is not understood, then accepts one', () => {
    expect(ids(['Find the right programme', 'hmm', 'about 3 years'])).toEqual(['programme', 'ageRetry', 'recommend'])
  })

  it('lets the visitor change topic while the age is still being asked', () => {
    expect(ids(['Find the right programme', 'what are the fees'])).toEqual(['programme', 'pricing'])
    expect(ids(['Find the right programme', 'tell me the 15 minute ritual'])).toEqual(['programme', 'method'])
    expect(chat(['Find the right programme', 'The 7 pillars'])[1].mode).toBe('normal')
  })

  it('a long realistic chat stays on topic every step', () => {
    expect(
      ids([
        'hello',
        'what is the 15 minute ritual',
        'and the pillars?',
        'my baby is 8 months old',
        'what do parents say',
        'how much does it cost',
        'ok book me a call',
        'thank you',
        'bye',
      ]),
    ).toEqual(['greeting', 'method', 'pillars', 'recommend', 'reviews', 'pricing', 'call', 'thanks', 'bye'])
  })

  it('a chat that starts with a chip and continues by typing', () => {
    expect(ids(['Who is Chaittali?', 'Her achievements', 'any online classes?', 'is the call free'])).toEqual([
      'about', 'achievements', 'formats', 'call',
    ])
  })

  it('the fees answer only quotes the one price she gave (Conscious Creation Hub)', () => {
    const r = chat(['how much is the course'])[0]
    expect(r.id).toBe('pricing')
    const t = text(r)
    expect(t).toMatch(/Conscious Creation Hub is ₹999/)
    expect(t).toMatch(/one-time payment that gives 9 months of access from the date of payment/)
    expect(t.replace(/₹999/g, '')).not.toMatch(/[₹$]|\brs\.?\s?\d|\d+\s?(rupees|inr)/i)
    expect(t).toMatch(/free 30-minute call/)
  })

  it('a pregnant visitor, or someone asking about the hub, is pointed to it with the price; the roadmap stage stays in development', () => {
    for (const q of ['I am pregnant', 'what is conscious creation hub', 'tell me about tagmango']) {
      const r = chat([q])[0]
      expect(['recommend', 'pregnancy']).toContain(r.id)
      expect(text(r)).toMatch(/₹999/)
      expect(text(r)).toMatch(/9 months of access/i)
    }
    expect(text(chat(['I am pregnant'])[0])).toMatch(/still in development/i)
  })

  it('contact and fallback answers offer her WhatsApp number', () => {
    for (const q of ['what is her phone number', 'asdfgh qwerty']) {
      const t = text(chat([q])[0])
      expect(t).toMatch(/WhatsApp/)
    }
    expect(text(chat(['how can I contact her'])[0])).toMatch(/\+91 79779 43995/)
  })

  it('knows her by the new spelling as well as the old one', () => {
    for (const q of ['who is chaittali shahh', 'who is chaitali shah', 'tell me about chaittali']) {
      expect(chat([q])[0].id).toBe('about')
    }
  })
})

describe('the line after the email step', () => {
  it('reads as proper sentences', () => {
    expect(toText(welcome())).toMatch(/^Ask me about the 15-minute daily ritual/)
    expect(toText(welcome('Happy to help!'))).toMatch(/^Happy to help! Ask me about/)
    expect(toText(welcome('In the meantime,'))).toMatch(/^In the meantime, ask me about/)
  })
})

describe('answers read as plain text for the email to Chaittali', () => {
  it('has a readable text version for every answer', () => {
    for (const id of ['greeting', 'help', 'call', 'pillars', 'method', 'start', 'about', 'achievements', 'series', 'reviews', 'pricing', 'contact', 'formats', 'carnival', 'thanks', 'bye', 'programme', 'ageRetry', 'programmes', 'fallback']) {
      const t = toText(getAnswer(id))
      expect(t.length, id).toBeGreaterThan(20)
      expect(t, id).not.toMatch(/\[object|undefined|<[a-z]/)
    }
    expect(toText(getAnswer('pillars'))).toMatch(/1\. Sensory Stimulation[\s\S]*7\. Math/)
    expect(toText(getAnswer('call'))).toMatch(/https:\/\/calendly\.com/)
  })
})
