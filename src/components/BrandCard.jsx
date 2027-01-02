import { Link } from 'react-router-dom'
import Sprig from './Sprig.jsx'

// One card in the brands grid or on a brand page: the cover picture (or a soft art panel when there is none),
// a small label, the brand or collaboration name, a short line and one button that goes to Instagram or to the brand page.
export default function BrandCard({ img, pos, alt, artText, kick, title, text, to, href, label }) {
  return (
    <article className="brand">
      <figure className="brand-photo">
        {img ? (
          <img src={img} alt={alt} loading="lazy" decoding="async" style={pos ? { objectPosition: pos } : undefined} />
        ) : (
          <div className="brand-art" aria-hidden="true">
            <Sprig style={{ right: -18, bottom: -26, width: 150, transform: 'rotate(-16deg)' }} />
            <span>{artText}</span>
          </div>
        )}
        <span className="brand-kick">{kick}</span>
      </figure>
      <div className="brand-body">
        <h3>{title}</h3>
        <p>{text}</p>
        {to ? (
          <Link className="btn btn-g sm brand-btn" to={to}>
            {label} <span className="arr">→</span>
          </Link>
        ) : (
          <a className="btn btn-g sm brand-btn" href={href} target="_blank" rel="noopener noreferrer">
            {label} <span className="arr">→</span>
          </a>
        )}
      </div>
    </article>
  )
}
