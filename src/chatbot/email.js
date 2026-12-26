// Light client-side check for the chat's email step. Not a deliverability check.
export function isValidEmail(value) {
  const v = String(value).trim()
  return v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
}

// Posts a message to the configured form-service endpoint (Formspree style: JSON in, inbox out).
// Resolves true only when the endpoint accepted it. With no endpoint nothing is sent anywhere.
// `keepalive` lets a send finish while the page is closing.
export async function sendLead(endpoint, fields, { keepalive = false } = {}) {
  if (!endpoint) return false
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ source: 'Website chatbot', ...fields }),
      keepalive,
    })
    return res.ok
  } catch {
    return false
  }
}

const TOPIC_LABELS = {
  greeting: 'Said hello',
  call: 'Free clarity call',
  programme: 'Finding the right programme',
  programmes: 'All programmes',
  pillars: 'The 7 pillars',
  method: '15-minute daily ritual',
  start: 'When to start',
  about: 'About Chaitali',
  achievements: 'Achievements',
  series: 'Video series',
  reviews: 'Reviews',
  pricing: 'Fees (no answer given, pointed to the call)',
  carnival: 'Brain Carnival',
  thanks: 'Said thanks',
  fallback: 'Question the bot could not answer',
}

// Plain-text summary of what a visitor did in the chat. `events` are
// { kind: 'q', text, topic } for each thing they asked or tapped and
// { kind: 'rec', age, titles } for each programme recommendation.
export function buildSummary(email, events) {
  const asked = events.filter((e) => e.kind === 'q')
  const topics = [...new Set(asked.map((e) => TOPIC_LABELS[e.topic] || e.topic))]
  const lines = [`Visitor: ${email}`, '']
  if (topics.length) lines.push(`Topics: ${topics.join(', ')}`, '')
  if (asked.length) {
    lines.push('What they asked or tapped:')
    asked.forEach((e, i) => lines.push(`${i + 1}. ${e.text.slice(0, 200)}`))
    lines.push('')
  }
  events
    .filter((e) => e.kind === 'rec')
    .forEach((e) => lines.push(`Recommended for "${e.age.slice(0, 80)}": ${e.titles.length ? e.titles.join(', ') : 'none, outside the ages covered'}`))
  return lines.join('\n').trim()
}
