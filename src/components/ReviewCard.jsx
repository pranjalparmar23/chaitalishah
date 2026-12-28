import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

// Every card shows a short preview; when the text is cut off, "Read more" opens the full review in a dialog.

export default function ReviewCard({ review }) {
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null)
  const openerRef = useRef(null)
  const textRef = useRef(null)
  const [cut, setCut] = useState(false)

  useLayoutEffect(() => {
    const el = textRef.current
    if (!el) return undefined
    const measure = () => setCut(el.scrollHeight > el.clientHeight + 1)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [review.t])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const opener = openerRef.current
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      opener?.focus()
    }
  }, [open])

  return (
    <article className="rcard">
      <span className="rq" aria-hidden="true">
        “
      </span>
      <p className="rt rt-clamp" ref={textRef}>{review.t.replace(/\s*\n+\s*/g, ' ')}</p>
      {cut && (
        <button type="button" className="rmore-btn" ref={openerRef} onClick={() => setOpen(true)}>
          Read more <span className="arr">→</span>
        </button>
      )}
      <footer>
        <b>{review.n}</b>
      </footer>
      {open &&
        createPortal(
          <div className="rmodal" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
            <div className="rmodal-box" role="dialog" aria-modal="true" aria-label={`Review by ${review.n}`}>
              <button type="button" className="rmodal-x" ref={closeRef} onClick={() => setOpen(false)} aria-label="Close">
                ×
              </button>
              <span className="rq" aria-hidden="true">
                “
              </span>
              <p className="rt rt-full">{review.t}</p>
              <footer>
                <b>{review.n}</b>
              </footer>
            </div>
          </div>,
          document.body,
        )}
    </article>
  )
}
