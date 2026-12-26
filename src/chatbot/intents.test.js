import { describe, expect, it } from 'vitest'
import { CHIPS, findIntent } from './intents.js'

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

  it('falls back politely on unknown questions', () => {
    expect(findIntent('zzz qqq')).toBe('fallback')
    expect(findIntent('')).toBe('fallback')
  })
})
