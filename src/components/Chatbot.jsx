import { useEffect, useRef, useState } from 'react'
import Answer from './ChatAnswers.jsx'
import { CHIPS, findIntent, followUps } from '../chatbot/intents.js'
import { AGE_CHIPS, parseAge, recommend } from '../chatbot/programmes.js'
import { isValidEmail, sendLead } from '../chatbot/email.js'
import { LEAD_ENDPOINT } from '../data/content.js'
import heroImg from '../assets/hero.jpg'

const EMAIL_ASK = (
  <>
    Hi, I’m the Brainy Tots assistant 🌿
    <br />
    {LEAD_ENDPOINT
      ? 'May I have your email id? Chaitali can then connect with you by email.'
      : 'May I have your email id? Then you can ask me anything below.'}
  </>
)

const WELCOME = (
  <>
    Lovely, thank you! Ask me about the <b>15-minute daily ritual</b>, the 7 pillars, or the free 20-minute clarity
    call.
  </>
)

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([]) // {id, who:'b'|'u', body}
  const [typing, setTyping] = useState(false)
  const [nudge, setNudge] = useState(false)
  const [draft, setDraft] = useState('')
  const [stage, setStage] = useState('email') // 'email' first, then 'chat'
  const [error, setError] = useState('')
  const [suggest, setSuggest] = useState([]) // quick replies under the conversation
  const mode = useRef('normal') // 'age' while waiting for the child's age
  const session = useRef(0) // bumped on New chat so late timers and sends are ignored
  const started = useRef(false)
  const nextId = useRef(0)
  const bodyRef = useRef(null)
  const inputRef = useRef(null)
  const fabRef = useRef(null)
  const timers = useRef([])

  const later = (fn, ms) => {
    const s = session.current
    const t = setTimeout(() => s === session.current && fn(), ms)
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
      push('b', EMAIL_ASK)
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

  const newChat = () => {
    session.current += 1
    timers.current.forEach(clearTimeout)
    timers.current.length = 0
    mode.current = 'normal'
    setTyping(false)
    setStage('email')
    setSuggest([])
    setError('')
    setDraft('')
    setMessages([{ id: nextId.current++, who: 'b', body: EMAIL_ASK }])
    later(() => inputRef.current?.focus(), 100)
  }

  const ask = (q) => {
    const text = q.trim()
    if (typing || !text) return
    push('u', text)
    setTyping(true)
    let id
    let data
    if (mode.current === 'age') {
      const a = parseAge(text)
      const other = findIntent(text)
      if (a) {
        mode.current = 'normal'
        id = 'recommend'
        data = { a, stages: recommend(a) }
      } else if (other !== 'fallback' && other !== 'programme') {
        mode.current = 'normal'
        id = other
      } else {
        id = 'ageRetry'
      }
    } else {
      id = findIntent(text)
      if (id === 'programme') mode.current = 'age'
    }
    later(() => {
      setTyping(false)
      push('b', <Answer id={id} data={data} />)
      setSuggest(id === 'programme' || id === 'ageRetry' ? AGE_CHIPS : followUps(id))
    }, 650)
  }

  const goToChat = (note) => {
    setTyping(true)
    later(() => {
      setTyping(false)
      push('b', note)
      push('b', WELCOME)
      setStage('chat')
      setSuggest(CHIPS)
      later(() => inputRef.current?.focus(), 100)
    }, 600)
  }

  const submitEmail = async () => {
    const v = draft.trim()
    if (typing) return
    if (!isValidEmail(v)) {
      setError('Please enter a valid email id, like name@example.com')
      return
    }
    setError('')
    setDraft('')
    push('u', v)
    setTyping(true)
    const s = session.current
    const sent = await sendLead(LEAD_ENDPOINT, v)
    if (s !== session.current) return
    setTyping(false)
    if (!LEAD_ENDPOINT) goToChat('Thanks!')
    else if (sent) goToChat('Thank you, Chaitali will connect with you by email.')
    else goToChat('I couldn’t send your email just now. You can book a call with Chaitali anytime.')
  }

  const skipEmail = () => {
    if (typing) return
    setError('')
    setDraft('')
    push('u', 'Skip for now')
    goToChat('No problem.')
  }

  const submit = (e) => {
    e.preventDefault()
    if (stage === 'email') {
      submitEmail()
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
          <img src={heroImg} alt="" />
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
          {open && stage === 'email' && (
            <button type="button" onClick={skipEmail}>
              Skip for now
            </button>
          )}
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
        <form className="cb-form" autoComplete={stage === 'email' ? 'email' : 'off'} noValidate onSubmit={submit}>
          <input
            ref={inputRef}
            type={stage === 'email' ? 'email' : 'text'}
            inputMode={stage === 'email' ? 'email' : 'text'}
            placeholder={stage === 'email' ? 'Your email id…' : 'Type your question…'}
            aria-label={stage === 'email' ? 'Your email id' : 'Your question'}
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
