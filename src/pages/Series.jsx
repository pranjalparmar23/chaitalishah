import { Link, useParams } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Sprig from '../components/Sprig.jsx'
import Btn from '../components/Btn.jsx'
import VideoCard from '../components/VideoCard.jsx'
import { seriesList, findSeries } from '../data/series.js'
import { INSTAGRAM_REELS_URL } from '../data/content.js'

export default function Series() {
  const { sid } = useParams()
  const series = findSeries(sid)

  return (
    <>
      <section className="phead">
        <Sprig style={{ right: -20, top: -20, width: 220, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <Badge icon="play">Learn With Me</Badge>
          <h1 className="t-hero sm">Watch &amp; Learn</h1>
          <p className="t-lg muted">
            Short videos on how a child’s brain grows, from the first days onwards. Pick a series, then open any video
            for its summary, tags and full description.
          </p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <nav className="filters" aria-label="Choose a series">
            {seriesList.map((s) => (
              <Link
                key={s.id}
                to={`/series/${s.id}`}
                className={`fchip${s.id === series.id ? ' on' : ''}`}
                aria-current={s.id === series.id ? 'page' : undefined}
              >
                {s.name} · {s.videos.length}
              </Link>
            ))}
          </nav>
          <p className="t-lg muted ser-blurb">{series.blurb}</p>

          <div className="sgrid">
            {series.videos.map((v) => (
              <VideoCard key={v.n} series={series} video={v} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <Btn kind="g" href={INSTAGRAM_REELS_URL}>
              Watch all videos on Instagram
            </Btn>
          </div>
        </div>
      </section>
    </>
  )
}
