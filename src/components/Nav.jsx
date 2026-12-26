import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Btn from './Btn.jsx'
import { site } from '../data/content.js'

function Logo() {
  return (
    <Link className="logo" to="/" aria-label="Chaitali Shah, home">
      <span className="mark">
        <Icon name="leaf" />
      </span>
      <span>{site.name}</span>
    </Link>
  )
}

function useScrollProgress(deps) {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const update = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setPct(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [deps])
  return pct
}

export default function Nav({ active, pathname }) {
  // The drawer is "open" only for the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname
  const setOpen = (v) => setOpenOn(v ? pathname : null)
  const pct = useScrollProgress(pathname)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpenOn(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className="nv">
        <div className="wrap">
          <Logo />
          <nav className="navl" aria-label="Main">
            {site.nav.map(([name, key], i) => (
              <Link
                key={key}
                to={key === 'home' ? '/' : `/${key}`}
                className={key === active ? 'on' : ''}
                aria-current={key === active ? 'page' : undefined}
              >
                <em>0{i + 1}</em>
                {name}
              </Link>
            ))}
          </nav>
          <span className="nav-r">
            <Btn small>Free 20-min call</Btn>
            <button
              className="burger"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </span>
        </div>
        <div className="prog">
          <i style={{ width: `${pct}%` }} />
        </div>
      </header>

      <div className={`drawer${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="bk" onClick={() => setOpen(false)} />
        <div className="dr" role="dialog" aria-label="Menu">
          <button className="x" aria-label="Close menu" onClick={() => setOpen(false)}>
            ✕
          </button>
          {site.nav.map(([name, key]) => (
            <Link
              key={key}
              className={`l${key === active ? ' on' : ''}`}
              to={key === 'home' ? '/' : `/${key}`}
              tabIndex={open ? 0 : -1}
            >
              {name}
            </Link>
          ))}
          <Btn>Free 20-min clarity call</Btn>
        </div>
      </div>
    </>
  )
}
