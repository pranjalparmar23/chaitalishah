import { describe, expect, it } from 'vitest'
import { AGE_CHIPS, detectAge, parseAge, recommend } from './programmes.js'

const pick = (text) => recommend(parseAge(text))

describe('programme finder', () => {
  it('suggests the pregnancy stages for expecting parents', () => {
    expect(pick('I am pregnant')).toEqual([0, 1])
    expect(pick('Expecting a baby')).toEqual([0, 1])
  })

  it('reads months, single ages and ranges', () => {
    expect(pick('18 months')).toEqual([2])
    expect(pick('my son is 4 years old')).toEqual([3])
    expect(pick('8 to 12 years')).toEqual([4])
    expect(pick('6 to 7 years')).toEqual([3, 4])
    expect(pick('2 to 3 years')).toEqual([2, 3])
    expect(pick('Under 2 years')).toEqual([2])
  })

  it('returns nothing outside the roadmap and null for non-ages', () => {
    expect(pick('15')).toEqual([])
    expect(parseAge('hello there')).toBeNull()
  })

  it('understands every age chip', () => {
    AGE_CHIPS.forEach((c) => expect(parseAge(c), c).not.toBeNull())
  })

  it('reads an age only when the message is plainly about a child', () => {
    expect(detectAge('my son is 5')).toEqual({ kind: 'age', lo: 5, hi: 5 })
    expect(detectAge('a 3 year old')).toEqual({ kind: 'age', lo: 3, hi: 3 })
    expect(detectAge('18 months')).toEqual({ kind: 'age', lo: 1.5, hi: 1.5 })
    expect(detectAge('I am pregnant')).toEqual({ kind: 'expecting' })
    for (const other of ['15 minute ritual', 'the 7 pillars', 'I have 2 kids', 'what is the price', 'hello', '0-9 months series']) {
      expect(detectAge(other), other).toBeNull()
    }
  })
})
