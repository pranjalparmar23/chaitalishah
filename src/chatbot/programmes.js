// Age-based programme finder for the chatbot. Rule-based, no AI.
// Ranges mirror the roadmap on the About page (src/data/about.js, future.stages).

// index into future.stages -> [from, to] in years
const RANGES = { 2: [0, 3], 3: [2, 7], 4: [6, 12] }

export const AGE_CHIPS = ['Expecting a baby', 'Under 2 years', '2 to 3 years', '4 to 5 years', '6 to 7 years', '8 to 12 years']

// Turns what a parent typed into { kind: 'expecting' } or { kind: 'age', lo, hi } (years), or null.
export function parseAge(text) {
  const t = String(text).toLowerCase()
  if (/(expect|pregnan|due\b|bump|not born|planning)/.test(t)) return { kind: 'expecting' }
  if (/newborn|just born/.test(t)) return { kind: 'age', lo: 0, hi: 0 }
  const months = t.match(/(\d+(?:\.\d+)?)\s*(?:months?|mos?\b)/)
  if (months) {
    const y = Number(months[1]) / 12
    return { kind: 'age', lo: y, hi: y }
  }
  const under = t.match(/under\s+(\d+(?:\.\d+)?)/)
  if (under) return { kind: 'age', lo: 0, hi: Number(under[1]) - 0.01 }
  const range = t.match(/(\d+(?:\.\d+)?)\s*(?:to|-|–|and)\s*(\d+(?:\.\d+)?)/)
  if (range) return { kind: 'age', lo: Number(range[1]), hi: Number(range[2]) }
  const one = t.match(/(\d+(?:\.\d+)?)/)
  if (one) {
    const n = Number(one[1])
    if (n <= 40) return { kind: 'age', lo: n, hi: n }
  }
  return null
}

// Returns the stage indexes (into future.stages) that fit.
export function recommend(parsed) {
  if (!parsed) return []
  if (parsed.kind === 'expecting') return [0, 1]
  return Object.entries(RANGES)
    .filter(([, [from, to]]) => parsed.lo <= to && parsed.hi >= from)
    .map(([i]) => Number(i))
}

// Reads a child's age out of a free-text question, but only when it is plainly about a child:
//  - "my daughter is 4", "she is 18 months old", "a 3 year old"
//  - or the whole message is just an age ("4 years", "18 months", "6 to 7 years", "under 2 years", "expecting").
// Anything else (such as "15 minute ritual" or "7 pillars") returns null, so numbers in other questions
// never turn into an age.
const CHILD = /\b(?:son|daughter|baby|child|kid|toddler|boy|girl|little one|twins?|newborn|infant|preschooler)\b/
const AGE_UNIT = /\b\d+(?:\.\d+)?\s*(?:years?|yrs?|months?|mos?)\b/
const AGE_ONLY =
  /^(?:(?:she|he|they|it|baby|child|my \w+|the baby|the child) (?:is|s)\s+)?(?:aged?\s+)?(?:under\s+)?\d+(?:\.\d+)?(?:\s*(?:to|-|and)\s*\d+(?:\.\d+)?)?\s*(?:years?|yrs?|months?|mos?)?(?:\s+old)?$/

export function detectAge(text) {
  const t = String(text).toLowerCase().replace(/[’']/g, '').replace(/\s+/g, ' ').trim()
  if (/\b(?:expecting|pregnan\w*|due date)\b/.test(t) && !/\b(?:what|how|why|when)\b/.test(t)) return parseAge(t)
  if (/^(?:newborn|new born|just born)$/.test(t)) return parseAge(t)
  if (AGE_ONLY.test(t) && /\d/.test(t)) return parseAge(t)
  if (/\b\d+(?:\.\d+)?\s*(?:years?|yrs?|months?|mos?)\s*old\b/.test(t)) return parseAge(t)
  const aged = /\b(?:is|was|turned|turning|aged?)\s+\d/.test(t) || /\b\d+(?:\.\d+)?\s*(?:years?|yrs?|months?|mos?)\s*old\b/.test(t) || /\bold\b/.test(t)
  if (CHILD.test(t) && (AGE_UNIT.test(t) || aged) && /\d/.test(t)) return parseAge(t)
  if (CHILD.test(t) && /\b(?:newborn|just born)\b/.test(t)) return parseAge(t)
  return null
}
