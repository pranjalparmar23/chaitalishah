// Light client-side check for the chat's email step. Not a deliverability check.
export function isValidEmail(value) {
  const v = String(value).trim()
  return v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
}

// Sends the visitor's email to the configured form endpoint. Resolves true only when the
// endpoint accepted it. With no endpoint set nothing is sent anywhere.
export async function sendLead(endpoint, email) {
  if (!endpoint) return false
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email: email.trim(), source: 'Website chatbot' }),
    })
    return res.ok
  } catch {
    return false
  }
}
