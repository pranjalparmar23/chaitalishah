import { Link, useParams } from 'react-router-dom'
import SeriesMark from '../components/SeriesMark.jsx'
import Sprig from '../components/Sprig.jsx'
import Btn from '../components/Btn.jsx'
import Icon from '../components/Icon.jsx'
import VideoCard from '../components/VideoCard.jsx'
import { seriesList, findSeries } from '../data/series.js'
import { INSTAGRAM_REELS_URL } from '../data/content.js'

export default function Series() {
  const { sid } = useParams()
  const series = findSeries(sid)
  const [first, ...rest] = series.videos

  return (
    <>
      <section className="phead">
        <Sprig style={{ right: -20, top: -20, width: 220, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <SeriesMark align="left">Learn with me</SeriesMark>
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

          <Link className="feat vfeat" to={`/series/${series.id}/${first.n}`} style={{ '--ar': series.ratio }}>
            <div className="pcover">
              <img src={first.img} alt={`Video cover: ${first.cover}`} width="540" height={series.ratio.endsWith('960') ? 960 : 710} />
              <span className="pplay">
                <Icon name="play" />
              </span>
            </div>
            <div className="fb">
              <span className="count">
                {series.name} · Video {first.n} of {series.videos.length}
              </span>
              <h2 className="t-display">{first.t}</h2>
              <p className="t-lg muted">{first.summary}</p>
              <div className="meta">
                {first.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <span className="btn btn-p">
                Summary &amp; details<span className="arr">→</span>
              </span>
            </div>
          </Link>

          <div className="sgrid">
            {rest.map((v) => (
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
