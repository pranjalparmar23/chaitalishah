import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { pad, coverStyle } from '../lib/helpers.js'

export default function SeriesCard({ reel, index, latest = false }) {
  return (
    <Link className="scard" to={`/episode/${reel.n}`}>
      <div className="cwrap">
        <div className="cover" style={coverStyle(index)}>
          {latest && <span className="new">LATEST</span>}
          <span className="rn">{pad(reel.n)}</span>
          <span className="play">
            <Icon name="play" />
          </span>
          <span className="tk">{reel.tk}</span>
        </div>
      </div>
      <div className="sbody">
        <small>
          Reel {reel.n} · {reel.tk}
        </small>
        <h3>{reel.t}</h3>
        <p>{reel.d}</p>
      </div>
    </Link>
  )
}
