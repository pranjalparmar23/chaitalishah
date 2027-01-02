import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Btn from './Btn.jsx'
import { site } from '../data/content.js'

function Logo() {
  return (
    <Link className="logo" to="/" aria-label="Chaittali Shahh, home">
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

const THEME_COLORS = { light: '#3c7436', dark: '#3f4c26' }

function ThemeToggle() {
  const [dark, setDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark',
  )
  const toggle = () => {
    const next = !dark
    setDark(next)
    const root = document.documentElement
    if (next) root.setAttribute('data-theme', 'dark')
    else root.removeAttribute('data-theme')
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      /* private mode: the choice just isn't remembered */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next ? 'dark' : 'light'])
  }
  return (
    <button
      type="button"
      className="themebtn"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
    >
      {dark ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 13.2A8.5 8.5 0 1 1 10.8 3a6.8 6.8 0 0 0 10.2 10.2z" />
        </svg>
      )}
    </button>
  )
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
            {site.nav.map(([name, key]) => (
              <Link
                key={key}
                to={key === 'home' ? '/' : `/${key}`}
                className={key === active ? 'on' : ''}
                aria-current={key === active ? 'page' : undefined}
              >
                {name}
              </Link>
            ))}
          </nav>
          <span className="nav-r">
            <ThemeToggle />
            <Btn small>Free 30-min call</Btn>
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
          <Btn>Free 30-min clarity call</Btn>
        </div>
      </div>
    </>
  )
}
