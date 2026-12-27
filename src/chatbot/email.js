// Light client-side check for the chat's email step. Not a deliverability check.
export function isValidEmail(value) {
  const v = String(value).trim()
  return v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
}

// Works out what a form service's reply means. FormSubmit answers HTTP 200 even when it did NOT send the
// message (for example "This form needs Activation"), so the body has to be read, not just the status.
// Returns { ok: true } or { ok: false, reason: 'activation' | 'rejected' }.
export function interpretReply(status, bodyText) {
  let body = null
  try {
    body = JSON.parse(bodyText)
  } catch {
    // not JSON: fall back to the status alone
  }
  if (body && typeof body === 'object' && 'success' in body) {
    if (String(body.success) === 'true') return { ok: true }
    return { ok: false, reason: /activat/i.test(String(body.message)) ? 'activation' : 'rejected' }
  }
  return status >= 200 && status < 300 ? { ok: true } : { ok: false, reason: 'rejected' }
}

// Posts a message to the configured form-service endpoint (Formspree style: JSON in, inbox out).
// Resolves { ok, reason }. With no endpoint nothing is sent anywhere. FormSubmit often takes 20 seconds or
// more to answer (measured: ~20 s) even though the message is delivered, so the default wait is 40 s. After
// `timeoutMs` it resolves { ok: false, reason: 'timeout' } (the message may still arrive: the request is not
// cancelled), which callers must not present as a plain failure.
// `keepalive` lets a send finish while the page is closing.
export async function sendLead(endpoint, fields, { keepalive = false, timeoutMs = 40000 } = {}) {
  if (!endpoint) return { ok: false, reason: 'off' }
  const request = (async () => {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ source: 'Website chatbot', ...fields }),
        keepalive,
      })
      return interpretReply(res.status, await res.text())
    } catch {
      return { ok: false, reason: 'network' }
    }
  })()
  const timeout = new Promise((resolve) => setTimeout(() => resolve({ ok: false, reason: 'timeout' }), timeoutMs))
  return Promise.race([request, timeout])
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
