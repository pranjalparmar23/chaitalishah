import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { coverStyle } from '../lib/helpers.js'

export default function SeriesCard({ reel, index }) {
  return (
    <Link className="scard" to={`/episode/${reel.n}`}>
      <div className="cwrap">
        <div className="cover" style={coverStyle(index)}>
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
