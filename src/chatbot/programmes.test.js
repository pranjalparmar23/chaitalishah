import { describe, expect, it } from 'vitest'
import { AGE_CHIPS, parseAge, recommend } from './programmes.js'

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
})
