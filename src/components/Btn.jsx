import { Link } from 'react-router-dom'
import { BOOK_URL } from '../data/content.js'

// kind: p = primary, g = ghost, w = white, gw = ghost on dark.
// Pass `to` for an in-site route, otherwise `href` (defaults to the booking link, opens in a new tab).
export default function Btn({ kind = 'p', to, href = BOOK_URL, small = false, children }) {
  const cls = `btn btn-${kind}${small ? ' sm' : ''}`
  const arrow = kind === 'p' || kind === 'w' ? <span className="arr">→</span> : null
  if (to) {
    return (
      <Link className={cls} to={to}>
        {children}
        {arrow}
      </Link>
    )
  }
  return (
    <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      {arrow}
    </a>
  )
}
