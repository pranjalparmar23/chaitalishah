// Light client-side check for the chat's email step. Not a deliverability check.
export function isValidEmail(value) {
  const v = String(value).trim()
  return v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
}

// The chat asks for a phone number or an email id before anything else. Returns { kind: 'email' | 'phone', value }
// (phone numbers are kept as typed but without spaces, dots, dashes or brackets), or null if it is neither.
export function parseContact(value) {
  const v = String(value).trim()
  if (isValidEmail(v)) return { kind: 'email', value: v }
  const digits = v.replace(/[\s().-]/g, '')
  if (/^\+?\d{10,15}$/.test(digits) && !/^(\d)\1+$/.test(digits.replace('+', ''))) return { kind: 'phone', value: digits }
  return null
}

// Works out what a form service's reply means. Some form services answer HTTP 200 even when they did NOT send
// the message (FormSubmit did, with "This form needs Activation"; Web3Forms answers { success: true|false }), so the body
// has to be read, not just the status.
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
// Resolves { ok, reason }. With no endpoint nothing is sent anywhere. The old service (FormSubmit) often took
// 20 seconds or more to answer even though the message was delivered, so the default wait is still 40 s. After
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
  help: 'Asked what the assistant can do',
  call: 'Free clarity call',
  programme: 'Finding the right programme',
  programmes: 'All programmes',
  pillars: 'The 7 pillars',
  method: '15-minute daily ritual',
  start: 'When to start',
  about: 'About Chaittali',
  achievements: 'Achievements',
  series: 'Video series',
  reviews: 'Reviews',
  pricing: 'Fees and joining (only the Conscious Creation Hub price is quoted; otherwise pointed to the call)',
  contact: 'How to contact Chaittali',
  formats: 'Online or offline classes',
  pregnancy: 'Expecting a baby',
  carnival: 'Brain Carnival',
  thanks: 'Said thanks',
  bye: 'Said goodbye',
  fallback: 'Something the assistant could not answer',
}

// What goes to Chaittali: a short summary she can read at a glance, then the whole conversation.
// `chat` is [{ who: 'u' | 'b', text }] in order (the visitor's messages and the assistant's replies);
// `events` are { kind: 'q', text, topic } for each thing they asked or tapped and
// { kind: 'rec', age, titles } for each programme suggestion.
// Returns `fields` (one labelled row each in the email, so it reads well even if line breaks are lost),
// and `summary` / `conversation` as plain text.
export function buildReport(email, events, chat) {
  const asked = events.filter((e) => e.kind === 'q')
  const topics = [...new Set(asked.map((e) => TOPIC_LABELS[e.topic] || e.topic))]
  const fields = { 'Questions asked': String(asked.length) }
  if (topics.length) fields.Topics = topics.join(', ')
  if (asked.length) fields['What they asked'] = asked.map((e, i) => `${i + 1}. ${e.text.slice(0, 160)}`).join('\n')
  const recs = events.filter((e) => e.kind === 'rec')
  if (recs.length) {
    fields['Programme suggested'] = recs
      .map((e) => `For "${e.age.slice(0, 80)}": ${e.titles.length ? e.titles.join(', ') : 'nothing (outside the ages covered)'}`)
      .join('\n')
  }
  const unanswered = asked.filter((e) => e.topic === 'fallback')
  if (unanswered.length) fields['Could not answer'] = unanswered.map((e) => `"${e.text.slice(0, 120)}"`).join('; ')
  const notes = []
  if (asked.some((e) => e.topic === 'pricing')) notes.push('Asked about fees or joining.')
  if (asked.some((e) => ['call', 'pricing', 'contact'].includes(e.topic))) notes.push('Was shown the booking link.')
  if (notes.length) fields.Notes = notes.join(' ')
  const conversation = chat.map((m) => `${m.who === 'u' ? 'Visitor' : 'Assistant'}: ${m.text}`).join('\n\n')
  fields['Full conversation'] = conversation
  const summary = [`Visitor: ${email}`, ...Object.entries(fields).filter(([k]) => k !== 'Full conversation').map(([k, v]) => `${k}: ${v}`)].join('\n')
  return { fields, summary, conversation }
}
