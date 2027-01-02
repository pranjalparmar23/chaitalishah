import { useEffect, useRef, useState } from 'react'
import { Blocks } from './ChatAnswers.jsx'
import { LEAD_ENDPOINT, FORM_ACCESS, BOOK_URL } from '../data/content.js'
import { CHIPS, followUps } from '../chatbot/intents.js'
import { AGE_CHIPS } from '../chatbot/programmes.js'
import { respond } from '../chatbot/engine.js'
import { emailAsk, getAnswer, toText, welcome } from '../chatbot/answers.js'
import { buildReport, parseContact, sendLead } from '../chatbot/email.js'
import { future } from '../data/about.js'
import avatarImg from '../assets/avatar.jpg'

const bookLink = (label) => ({ label, href: BOOK_URL })

// How long the visitor can be quiet before the conversation so far is sent to Chaittali.
const IDLE_MS = 45000

// Sends Chaittali a summary and the whole conversation so far. Only when an endpoint is set, the visitor gave an
// phone number or email and asked at least one question, and only when there is something new since the last send.
function flushChat(log, chat, keepalive = false) {
  if (!LEAD_ENDPOINT || !log.contact || !log.events.length || chat.length === log.sent) return
  const before = log.sent
  log.sent = chat.length
  const { fields } = buildReport(log.contact, log.events, chat)
  sendLead(
    LEAD_ENDPOINT,
    { ...FORM_ACCESS, subject: `Chatbot conversation: ${log.contact}`, from_name: 'chaittalishahh.com chatbot', [log.kind === 'phone' ? 'phone' : 'email']: log.contact, ...fields },
    { keepalive },
  ).then((r) => {
    // A real failure is retried at the next send; a timeout usually means it arrived anyway.
    if (!r.ok && r.reason !== 'timeout') log.sent = Math.min(log.sent, before)
  })
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([]) // {id, who:'b'|'u', body}
  const [typing, setTyping] = useState(false)
  const [nudge, setNudge] = useState(false)
  const [draft, setDraft] = useState('')
  const [stage, setStage] = useState('email') // 'email' first, then 'chat'
  const [error, setError] = useState('')
  const [suggest, setSuggest] = useState([]) // quick replies under the conversation
  const log = useRef({ contact: '', kind: '', events: [], sent: 0 }) // what this visitor asked, for Chaittali's summary
  const chat = useRef([]) // the whole conversation as plain text, [{who, text}]
  const mode = useRef('normal') // 'age' while waiting for the child's age
  const busy = useRef(false) // true from a question until its answer is shown: one question, one answer
  const session = useRef(0) // bumped on New chat so late timers and sends are ignored
  const started = useRef(false)
  const nextId = useRef(0)
  const bodyRef = useRef(null)
  const inputRef = useRef(null)
  const fabRef = useRef(null)
  const timers = useRef([])
  const idle = useRef(0)

  const later = (fn, ms) => {
    const s = session.current
    const t = setTimeout(() => s === session.current && fn(), ms)
    timers.current.push(t)
  }

  const flush = (keepalive = false) => {
    clearTimeout(idle.current)
    flushChat(log.current, chat.current, keepalive)
  }

  // Once the visitor has been quiet for a while, send what has been said since the last send.
  const armIdle = () => {
    clearTimeout(idle.current)
    idle.current = setTimeout(() => flush(), IDLE_MS)
  }

  // gentle nudge: appears after 5s, disappears after 16s, never once the chat was opened
  useEffect(() => {
    const show = setTimeout(() => !started.current && setNudge(true), 5000)
    const hide = setTimeout(() => setNudge(false), 16000)
    const pending = timers.current
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
      pending.forEach(clearTimeout)
    }
  }, [])

  // send the summary if the visitor leaves the page or switches away mid-chat
  useEffect(() => {
    const send = () => flushChat(log.current, chat.current, true)
    const onVisibility = () => document.visibilityState === 'hidden' && send()
    window.addEventListener('pagehide', send)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('pagehide', send)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  useEffect(() => {
    const el = bodyRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, typing])

  // a visitor line is plain text; an assistant line is blocks (see answers.js)
  const say = (who, content) => {
    const blocks = typeof content === 'string' ? null : content
    chat.current.push({ who, text: blocks ? toText(blocks) : content })
    setMessages((m) => [...m, { id: nextId.current++, who, blocks, text: blocks ? '' : content }])
  }

  const toggle = (next) => {
    if (!next) flush()
    setOpen(next)
    setNudge(false)
    if (next && !started.current) {
      started.current = true
      say('b', emailAsk(Boolean(LEAD_ENDPOINT)))
    }
    if (next) later(() => inputRef.current?.focus(), 300)
  }

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        flush()
        setOpen(false)
        fabRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const newChat = () => {
    flush()
    log.current = { contact: '', kind: '', events: [], sent: 0 }
    chat.current = []
    session.current += 1
    timers.current.forEach(clearTimeout)
    timers.current.length = 0
    mode.current = 'normal'
    busy.current = false
    setTyping(false)
    setStage('email')
    setSuggest([])
    setError('')
    setDraft('')
    setMessages([])
    say('b', emailAsk(Boolean(LEAD_ENDPOINT)))
    later(() => inputRef.current?.focus(), 100)
  }

  const ask = (q) => {
    const text = q.trim()
    if (busy.current || !text) return
    busy.current = true
    say('u', text)
    setTyping(true)
    const r = respond({ mode: mode.current }, text)
    mode.current = r.mode
    log.current.events.push({ kind: 'q', text, topic: r.topic })
    if (r.data) {
      log.current.events.push({ kind: 'rec', age: r.age || text, titles: r.data.stages.map((i) => future.stages[i].title) })
    }
    later(() => {
      setTyping(false)
      say('b', getAnswer(r.id, r.data))
      setSuggest(r.id === 'programme' || r.id === 'ageRetry' ? AGE_CHIPS : followUps(r.id, r.also))
      busy.current = false
      armIdle()
    }, 650)
  }

  // One message: what just happened with the email, then what the visitor can ask.
  const goToChat = (note, lead = '') => {
    busy.current = true
    setTyping(true)
    later(() => {
      setTyping(false)
      say('b', [...note, ...welcome(lead)])
      setStage('chat')
      setSuggest(CHIPS)
      busy.current = false
      later(() => inputRef.current?.focus(), 100)
    }, 600)
  }

  const submitContact = async () => {
    const contact = parseContact(draft)
    if (busy.current) return
    if (!contact) {
      setError('Please enter a valid phone number or email id, like 98765 43210 or name@example.com')
      return
    }
    const v = contact.value
    const what = contact.kind === 'phone' ? 'phone number' : 'email'
    busy.current = true
    setError('')
    setDraft('')
    say('u', v)
    if (LEAD_ENDPOINT) say('b', [{ p: [`Sending your ${what} to Chaittali. This can take up to half a minute…`] }])
    setTyping(true)
    const s = session.current
    const result = await sendLead(LEAD_ENDPOINT, {
      ...FORM_ACCESS,
      subject: `Chatbot: new visitor ${what}`,
      from_name: 'chaittalishahh.com chatbot',
      [contact.kind]: v,
      message: `${v} opened the chatbot and shared their ${what}.`,
    })
    if (s !== session.current) return
    setTyping(false)
    busy.current = false
    // A timeout means no answer in time, not that sending failed: the message is usually delivered anyway.
    if (result.ok || result.reason === 'timeout') log.current = { contact: v, kind: contact.kind, events: [], sent: 0 }
    if (!LEAD_ENDPOINT) goToChat([{ p: ['Thanks!'] }])
    else if (result.ok) goToChat([{ p: ['Thank you, Chaittali will get in touch with you.'] }])
    else if (result.reason === 'timeout') {
      goToChat(
        [{ p: ['I’ve sent your details to Chaittali, but the confirmation is taking longer than usual. If you don’t hear back, you can ', bookLink('book a call with her'), ' anytime.'] }],
        'In the meantime,',
      )
    } else {
      goToChat(
        [{ p: ['I couldn’t pass your details to Chaittali just now. You can still ', bookLink('book a call with her'), ' anytime.'] }],
        'In the meantime,',
      )
    }
  }

  const submit = (e) => {
    e.preventDefault()
    if (stage === 'email') {
      submitContact()
      return
    }
    const v = draft
    setDraft('')
    ask(v)
  }

  return (
    <>
      <div
        className="cb-nudge"
        hidden={!nudge}
        role="button"
        tabIndex={0}
        onClick={() => toggle(true)}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && toggle(true)}
      >
        Questions about your child’s brain development? Ask me 🌿
      </div>

      <section
        className={`cb-panel${open ? ' open' : ''}`}
        id="cbP"
        role="dialog"
        aria-label="Chat with the Brainy Tots assistant"
        aria-hidden={!open}
      >
        <div className="cb-head">
          <img src={avatarImg} alt="" />
          <div>
            <b>Brainy Tots Assistant</b>
            <small>Here to help, 24/7</small>
          </div>
          <button className="cb-new" aria-label="Start a new chat" title="New chat" onClick={newChat}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 3-6.7" />
              <path d="M3 4v5h5" />
            </svg>
            <span>New chat</span>
          </button>
          <button
            className="cb-x"
            aria-label="Close chat"
            onClick={() => {
              toggle(false)
              fabRef.current?.focus()
            }}
          >
            ✕
          </button>
        </div>
        <div className="cb-body" ref={bodyRef} aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={`cb-m ${m.who}`}>
              {m.blocks ? <Blocks blocks={m.blocks} /> : m.text}
            </div>
          ))}
          {typing && (
            <div className="cb-m b cb-typing">
              <i />
              <i />
              <i />
            </div>
          )}
        </div>
        <div className="cb-chips">
          {open &&
            stage === 'chat' &&
            suggest.map((c) => (
              <button type="button" key={c} onClick={() => ask(c)}>
                {c}
              </button>
            ))}
        </div>
        {error && (
          <div className="cb-err" role="alert">
            {error}
          </div>
        )}
        <form className="cb-form" autoComplete={stage === 'email' ? 'on' : 'off'} noValidate onSubmit={submit}>
          <input
            ref={inputRef}
            type="text"
            inputMode="text"
            autoComplete={stage === 'email' ? 'email' : 'off'}
            placeholder={stage === 'email' ? 'Phone number or email id…' : 'Type your question…'}
            aria-label={stage === 'email' ? 'Your phone number or email id' : 'Your question'}
            maxLength={stage === 'email' ? 254 : 200}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value)
              if (error) setError('')
            }}
          />
          <button type="submit" aria-label="Send">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2 11 13" />
              <path d="m22 2-7 20-4-9-9-4z" />
            </svg>
          </button>
        </form>
        <div className="cb-note">Automated assistant. For advice about your child, book a call with Chaittali.</div>
      </section>

      <button
        ref={fabRef}
        className={`cb-fab${open ? ' open' : ''}`}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        aria-controls="cbP"
        onClick={() => toggle(!open)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.7A8 8 0 1 1 21 12Z" />
          <path d="M9 11.5c.3-1.4 1.4-2.3 3-2.3 1.7 0 3 .9 3 2.3 0 1.9-3 1.7-3 3.7" />
          <path d="M12 17.4h.01" />
        </svg>
      </button>
    </>
  )
}
