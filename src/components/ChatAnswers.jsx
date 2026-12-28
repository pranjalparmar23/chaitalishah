import { Link } from 'react-router-dom'
import { getAnswer } from '../chatbot/answers.js'

function Parts({ parts }) {
  return parts.map((part, i) => {
    if (typeof part === 'string') return part
    if (part.b) return <b key={i}>{part.b}</b>
    if (part.to) {
      return (
        <Link key={i} to={part.to}>
          {part.label}
        </Link>
      )
    }
    return (
      <a key={i} href={part.href} target={part.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
        {part.label}
      </a>
    )
  })
}

// Draws a message made of blocks (see answers.js).
export function Blocks({ blocks }) {
  return blocks.map((blk, i) => {
    if (blk.p) return <p key={i}><Parts parts={blk.p} /></p>
    if (blk.small) return <small key={i} className="cb-priv"><Parts parts={blk.small} /></small>
    const List = blk.ol ? 'ol' : 'ul'
    return (
      <List key={i}>
        {(blk.ol || blk.ul).map((item, n) => (
          <li key={n}>
            <Parts parts={item} />
          </li>
        ))}
      </List>
    )
  })
}

export default function Answer({ id, data }) {
  return <Blocks blocks={getAnswer(id, data)} />
}
