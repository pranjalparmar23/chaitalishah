import { describe, expect, it } from 'vitest'
import { CHIPS, findIntent, followUps } from './intents.js'

describe('chatbot intents', () => {
  it('routes the suggested chips to the right answers', () => {
    expect(findIntent(CHIPS[0])).toBe('method')
    expect(findIntent(CHIPS[1])).toBe('pillars')
    expect(findIntent(CHIPS[2])).toBe('call')
    expect(findIntent(CHIPS[3])).toBe('about')
    expect(findIntent(CHIPS[4])).toBe('start')
  })

  it('is case-insensitive', () => {
    expect(findIntent('HELLO')).toBe('greeting')
  })

  it('declines to guess prices and sends people to the call', () => {
    expect(findIntent('How much does it cost?')).toBe('pricing')
  })

  it('answers "what do parents say" with the reviews', () => {
    expect(findIntent('what do parents say?')).toBe('reviews')
    expect(findIntent('What did other parents think')).toBe('reviews')
  })

  it('falls back politely on unknown questions', () => {
    expect(findIntent('zzz qqq')).toBe('fallback')
    expect(findIntent('')).toBe('fallback')
  })
})

describe('chatbot quick replies', () => {
  const expectedFor = {
    'Find the right programme': 'programme',
    'All programmes': 'programmes',
    'Her achievements': 'achievements',
    'Parent reviews': 'reviews',
    'Brain Carnival': 'carnival',
    'See the series': 'series',
  }

  it('routes every suggested reply to a real answer', () => {
    const labels = new Set([...CHIPS, ...Object.keys(expectedFor)])
    for (const id of ['call', 'pillars', 'method', 'start', 'about', 'achievements', 'series', 'reviews', 'pricing', 'programmes', 'recommend', 'carnival', 'fallback']) {
      followUps(id).forEach((l) => labels.add(l))
    }
    for (const label of labels) {
      expect(findIntent(label), label).not.toBe('fallback')
    }
    for (const [label, id] of Object.entries(expectedFor)) expect(findIntent(label), label).toBe(id)
  })

  it('does not turn price questions into programme listings', () => {
    expect(findIntent('What is the price of the course?')).toBe('pricing')
  })
})
