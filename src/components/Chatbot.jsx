import { useEffect, useRef, useState } from 'react'
import Answer from './ChatAnswers.jsx'
import { CHIPS, findIntent } from '../chatbot/intents.js'
import heroImg from '../assets/hero.jpg'

const WELCOME = (
  <>
    Hi, I’m the Brainy Tots assistant 🌿
    <br />
    Ask me about the <b>Right Brain Ritual Method</b>, the 7 pillars, or the free 20-minute clarity call.
  </>
)

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([]) // {id, who:'b'|'u', body}
  const [typing, setTyping] = useState(false)
  const [nudge, setNudge] = useState(false)
  const [draft, setDraft] = useState('')
  const started = useRef(false)
  const nextId = useRef(0)
  const bodyRef = useRef(null)
  const inputRef = useRef(null)
  const fabRef = useRef(null)
  const timers = useRef([])

  const later = (fn, ms) => {
    const t = setTimeout(fn, ms)
    timers.current.push(t)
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

  useEffect(() => {
    const el = bodyRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, typing])

  const push = (who, body) => setMessages((m) => [...m, { id: nextId.current++, who, body }])

  const toggle = (next) => {
    setOpen(next)
    setNudge(false)
    if (next && !started.current) {
      started.current = true
      push('b', WELCOME)
    }
    if (next) later(() => inputRef.current?.focus(), 300)
  }

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        fabRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const ask = (q) => {
    const text = q.trim()
    if (typing || !text) return
    push('u', text)
    setTyping(true)
    const id = findIntent(text)
    later(() => {
      setTyping(false)
      push('b', <Answer id={id} />)
    }, 650)
  }

  const submit = (e) => {
    e.preventDefault()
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
          <img src={heroImg} alt="" />
          <div>
            <b>Brainy Tots Assistant</b>
            <small>Here to help, 24/7</small>
          </div>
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
              {m.body}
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
            CHIPS.map((c) => (
              <button type="button" key={c} onClick={() => ask(c)}>
                {c}
              </button>
            ))}
        </div>
        <form className="cb-form" autoComplete="off" onSubmit={submit}>
          <input
            ref={inputRef}
            type="text"
            placeholder="Type your question…"
            aria-label="Your question"
            maxLength={200}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="submit" aria-label="Send">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2 11 13" />
              <path d="m22 2-7 20-4-9-9-4z" />
            </svg>
          </button>
        </form>
        <div className="cb-note">Automated assistant. For advice about your child, book a call with Chaitali.</div>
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
