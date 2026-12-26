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
