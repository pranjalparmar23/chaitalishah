import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

// The age band (like "0-3 months") shows on the cover; plain parts like "Video 2" or "Intro" do not.
const band = (video) => /months/.test(video.part || '')

// A small card for one video of a series. Opens that video's detail page.
export default function VideoCard({ series, video }) {
  return (
    <Link className="pcard" to={`/series/${series.id}/${video.n}`} aria-label={`${video.t}: summary and details`}>
      <div className="pcover">
        <img src={video.img} alt={`Video cover: ${video.cover}`} width="540" height="752" loading="lazy" />
        {band(video) && <span className="pband">{video.part}</span>}
        <span className="pplay">
          <Icon name="play" />
        </span>
      </div>
      <div className="sbody">
        <small>
          {series.name} · Video {video.n} of {series.videos.length}
        </small>
        <h3>{video.t}</h3>
        <p>{video.d}</p>
        <span className="pwatch">
          View video <span className="arr">→</span>
        </span>
      </div>
    </Link>
  )
}
