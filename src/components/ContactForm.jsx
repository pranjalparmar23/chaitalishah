import { useEffect, useRef, useState } from 'react'
import Sprig from './Sprig.jsx'
import { isValidEmail, parseContact, sendLead } from '../chatbot/email.js'
import { Link } from 'react-router-dom'
import { CONTACT_FORM_ENDPOINT, FORM_ACCESS, WHATSAPP_URL, WHATSAPP_NUMBER, BOOK_URL } from '../data/content.js'

// Reasons for contact, grouped by who is writing. `kids: true` means the person is a parent or guardian, so the
// child's age is asked; everyone else (expecting parents, schools, brands, events) is not asked for a child's age.
const REASON_GROUPS = [
  {
    label: 'I am a parent or guardian',
    kids: true,
    items: [
      'Book a free 30-minute clarity call',
      'Classes for my child (offline or online)',
      'Right Brainy Tots programmes for my child',
      'A programme for parents of 0 to 3 year olds',
    ],
  },
  {
    label: 'I am expecting a baby',
    kids: false,
    items: ['Conscious Creation Hub (pregnancy and the first 1,000 days)', 'Garbha Sanskar guidance'],
  },
  {
    label: 'I represent a school or institute',
    kids: false,
    items: ['Collaboration with our school', 'Workshop or training for our teachers or parents'],
  },
  {
    label: 'I represent a brand or organisation',
    kids: false,
    items: ['Brand collaboration or partnership', 'Sponsorship or community programme'],
  },
  {
    label: 'Events and media',
    kids: false,
    items: ['Invite Chaittali to speak or to an event', 'Media or interview request'],
  },
  { label: 'Something else', kids: false, items: ['Something else'] },
]
const ASKS_AGE = (reason) => REASON_GROUPS.some((g) => g.kids && g.items.includes(reason))

const EMPTY = { name: '', phone: '', email: '', age: '', reason: '', consent: false, botcheck: '' }


// The "Reason for contact" list. A custom list (not the browser's own select menu, whose position the operating
// system decides and which can jump to the top of the window) so it always opens directly under its field.
// Follows the WAI-ARIA select-only combobox pattern: arrow keys, Home/End, Enter or Space, Escape, and Tab.
function ReasonSelect({ value, onChange, invalid, describedBy }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const wrap = useRef(null)
  const list = useRef(null)
  const flat = REASON_GROUPS.flatMap((g) => g.items)

  useEffect(() => {
    if (!open) return undefined
    const away = (ev) => {
      if (wrap.current && !wrap.current.contains(ev.target)) setOpen(false)
    }
    document.addEventListener('mousedown', away)
    document.addEventListener('touchstart', away)
    return () => {
      document.removeEventListener('mousedown', away)
      document.removeEventListener('touchstart', away)
    }
  }, [open])

  // When the list opens near the bottom of the window, scroll the page once so the whole list is in view.
  useEffect(() => {
    if (!open || !list.current) return
    const r = list.current.getBoundingClientRect()
    const over = r.bottom - window.innerHeight + 16
    if (over > 0) window.scrollBy({ top: over, behavior: 'auto' })
  }, [open])

  // Keep the highlighted row visible inside the list without moving the page.
  useEffect(() => {
    if (!open || active < 0 || !list.current) return
    const row = list.current.querySelector(`#cf-opt-${active}`)
    if (!row) return
    const top = row.offsetTop
    const bottom = top + row.offsetHeight
    const box = list.current
    if (top < box.scrollTop) box.scrollTop = top - 34
    else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = bottom - box.clientHeight + 6
  }, [open, active])

  const openList = () => {
    setActive(Math.max(0, flat.indexOf(value)))
    setOpen(true)
  }
  const choose = (i) => {
    onChange(flat[i])
    setOpen(false)
  }
  const onKey = (ev) => {
    const k = ev.key
    if (k === 'Tab') return setOpen(false)
    if (k === 'Escape') {
      if (open) ev.preventDefault()
      return setOpen(false)
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(k)) return
    ev.preventDefault()
    if (!open) return openList()
    if (k === 'ArrowDown') setActive((a) => Math.min(flat.length - 1, a + 1))
    else if (k === 'ArrowUp') setActive((a) => Math.max(0, a - 1))
    else if (k === 'Home') setActive(0)
    else if (k === 'End') setActive(flat.length - 1)
    else if (active >= 0) choose(active)
  }

  // first option number of each group, so every option gets one running number
  const starts = REASON_GROUPS.map((_, gi) => REASON_GROUPS.slice(0, gi).reduce((sum, g) => sum + g.items.length, 0))
  return (
    <div className="cf-select" ref={wrap}>
      <button
        type="button"
        id="cf-reason"
        role="combobox"
        className="cf-selbtn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="cf-reason-list"
        aria-activedescendant={open && active >= 0 ? `cf-opt-${active}` : undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKey}
      >
        <span className={value ? '' : 'ph'}>{value || 'Choose a reason…'}</span>
      </button>
      {open && (
        <ul className="cf-list" id="cf-reason-list" role="listbox" aria-label="Reason for contact" ref={list}>
          {REASON_GROUPS.map((g, gi) => [
            <li key={g.label} className="cf-gh" role="presentation">
              {g.label}
            </li>,
            ...g.items.map((r, ri) => {
              const i = starts[gi] + ri
              return (
                <li
                  key={r}
                  id={`cf-opt-${i}`}
                  role="option"
                  aria-selected={r === value}
                  className={`cf-op${i === active ? ' on' : ''}${r === value ? ' sel' : ''}`}
                  onMouseDown={(ev) => ev.preventDefault()}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => choose(i)}
                >
                  {r}
                </li>
              )
            }),
          ])}
        </ul>
      )}
    </div>
  )
}

function check(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  const c = parseContact(v.phone)
  if (!c || c.kind !== 'phone') e.phone = 'Please enter a WhatsApp or phone number with 10 to 15 digits.'
  if (!isValidEmail(v.email)) e.email = 'Please enter a valid email id.'
  if (!v.reason) e.reason = 'Please choose a reason for contact.'
  if (!v.consent) e.consent = 'Please tick the box to continue.'
  return e
}

// Reviews page: parents leave their details and the enquiry is emailed to Chaittali through Web3Forms.
export default function ContactForm() {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState({ kind: 'idle' }) // idle | sending | done | slow | failed
  const set = (k) => (ev) => setV((p) => ({ ...p, [k]: ev.target.type === 'checkbox' ? ev.target.checked : ev.target.value }))

  async function submit(ev) {
    ev.preventDefault()
    if (state.kind === 'sending') return
    const e = check(v)
    setErrors(e)
    if (Object.keys(e).length) return
    if (v.botcheck) return // a bot filled the hidden field: pretend success, send nothing
    setState({ kind: 'sending' })
    const phone = parseContact(v.phone).value
    const res = await sendLead(CONTACT_FORM_ENDPOINT, {
      source: 'Website contact form (Reviews page)',
      ...FORM_ACCESS,
      subject: 'New enquiry from chaittalishahh.com',
      from_name: 'chaittalishahh.com contact form',
      name: v.name.trim(),
      phone,
      email: v.email.trim(),
      ...(v.age.trim() ? { child_age: v.age.trim() } : {}),
      reason_for_contact: v.reason,
    })
    if (res.ok) {
      setState({ kind: 'done', name: v.name.trim().split(/\s+/)[0] })
      setV(EMPTY)
    } else if (res.reason === 'timeout') setState({ kind: 'slow' })
    else setState({ kind: 'failed' })
  }

  const busy = state.kind === 'sending'
  return (
    <section className="sec cform-sec" id="contact">
      <div className="wrap">
        <div className="cform">
          <Sprig style={{ left: -30, bottom: -40, width: 200 }} />
          <div className="cform-copy">
            <h2 className="t-display">Have a question before you start?</h2>
            <p className="t-lg muted">
              Leave your details and Chaittali will get back to you about ages, formats and where to begin.
            </p>
            <p className="cform-alt">
              Prefer to talk now? <a href={WHATSAPP_URL}>WhatsApp {WHATSAPP_NUMBER}</a> or{' '}
              <a href={BOOK_URL}>book a free 30-minute call</a>.
            </p>
          </div>

          {state.kind === 'done' ? (
            <div className="cform-card cform-ok" role="status">
              <h3>Thank you{state.name ? `, ${state.name}` : ''}!</h3>
              <p>Your details have reached Chaittali. She will contact you on WhatsApp or email soon.</p>
              <button type="button" className="btn btn-g sm" onClick={() => setState({ kind: 'idle' })}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form className="cform-card" onSubmit={submit} noValidate aria-label="Contact Chaittali">
              <div className={`cf-field${errors.reason ? ' bad' : ''}`}>
                <label htmlFor="cf-reason">Reason for contact</label>
                <ReasonSelect value={v.reason} onChange={(r) => setV((p) => ({ ...p, reason: r }))} invalid={!!errors.reason} describedBy={errors.reason ? 'cf-reason-e' : undefined} />
                {errors.reason && <span className="cf-err" id="cf-reason-e">{errors.reason}</span>}
              </div>
              <div className={`cf-field${errors.name ? ' bad' : ''}`}>
                <label htmlFor="cf-name">Name</label>
                <input id="cf-name" name="name" type="text" autoComplete="name" maxLength={80} value={v.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'cf-name-e' : undefined} />
                {errors.name && <span className="cf-err" id="cf-name-e">{errors.name}</span>}
              </div>
              <div className={`cf-field${errors.phone ? ' bad' : ''}`}>
                <label htmlFor="cf-phone">WhatsApp / phone number</label>
                <input id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="+91 …" value={v.phone} onChange={set('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'cf-phone-e' : undefined} />
                {errors.phone && <span className="cf-err" id="cf-phone-e">{errors.phone}</span>}
              </div>
              <div className={`cf-field${errors.email ? ' bad' : ''}`}>
                <label htmlFor="cf-email">Email id</label>
                <input id="cf-email" name="email" type="email" autoComplete="email" maxLength={120} value={v.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'cf-email-e' : undefined} />
                {errors.email && <span className="cf-err" id="cf-email-e">{errors.email}</span>}
              </div>
              <div className={`cf-field${errors.age ? ' bad' : ''}`}>
                <label htmlFor="cf-age">
                  Child’s age <span className="cf-opt">(optional)</span>
                </label>
                <input id="cf-age" name="child_age" type="text" maxLength={40} placeholder="e.g. 8 months or 3 years" value={v.age} onChange={set('age')} aria-invalid={!!errors.age} aria-describedby={errors.age ? 'cf-age-e' : undefined} />
                {errors.age && <span className="cf-err" id="cf-age-e">{errors.age}</span>}
              </div>
              <input className="cf-honey" type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" value={v.botcheck} onChange={set('botcheck')} />
              <div className={`cf-consent${errors.consent ? ' bad' : ''}`}>
                <label>
                  <input type="checkbox" checked={v.consent} onChange={set('consent')} aria-invalid={!!errors.consent} />
                  <span>
                    {ASKS_AGE(v.reason) || v.age.trim() ? 'I am the parent or guardian and agree to the' : 'I agree to the'}{' '}
                    <Link to="/privacy" target="_blank">Privacy Policy</Link>
                    .
                  </span>
                </label>
                {errors.consent && <span className="cf-err">{errors.consent}</span>}
              </div>
              <button className="btn btn-p cf-submit" type="submit" disabled={busy}>
                {busy ? 'Sending…' : 'Send my details'}
              </button>
              <p className="cf-status" role="status" aria-live="polite">
                {state.kind === 'slow' && 'This is taking longer than usual. Your details may already have reached Chaittali. You can also WhatsApp her to be sure.'}
                {state.kind === 'failed' && 'Sorry, we could not send that just now. Please try again, or WhatsApp Chaittali directly.'}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
