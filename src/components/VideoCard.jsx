import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

// A small card for one video of a series. Opens that video's detail page.
export default function VideoCard({ series, video }) {
  return (
    <Link className="pcard" to={`/series/${series.id}/${video.n}`} aria-label={`${video.t}: summary and details`}>
      <div className="pcover">
        <img src={video.img} alt={`Video cover: ${video.cover}`} width="540" height="752" loading="lazy" />
        <span className="pplay">
          <Icon name="play" />
        </span>
      </div>
      <div className="sbody">
        <small>
          {series.name} · {video.part || `Part ${video.n}`}
        </small>
        <h3>{video.t}</h3>
        <p>{video.d}</p>
        <span className="pwatch">
          Summary &amp; details <span className="arr">→</span>
        </span>
      </div>
    </Link>
  )
}
