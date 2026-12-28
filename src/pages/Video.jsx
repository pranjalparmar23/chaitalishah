import { Link, Navigate, useParams } from 'react-router-dom'
import Btn from '../components/Btn.jsx'
import Icon from '../components/Icon.jsx'
import SectionHead from '../components/SectionHead.jsx'
import VideoCard from '../components/VideoCard.jsx'
import { findSeries } from '../data/series.js'

export default function Video() {
  const { sid, n } = useParams()
  const series = findSeries(sid)
  const video = series.videos.find((v) => v.n === Number(n))
  if (!video) return <Navigate to={`/series/${series.id}`} replace />

  const i = series.videos.indexOf(video)
  const prev = series.videos[i - 1]
  const next = series.videos[i + 1]
  const more = series.videos.filter((v) => v !== video).slice(0, 3)

  return (
    <>
      <section className="sec">
        <div className="wrap">
          <div className="crumb">
            <Link to="/series">Series</Link>/<Link to={`/series/${series.id}`}>{series.name}</Link>/
            <span>
              Video {video.n} of {series.videos.length}
            </span>
          </div>
          <div className="ep" style={{ marginTop: 22 }}>
            <a
              className="vplayer"
              style={{ '--ar': series.ratio }}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch ${video.t} on Instagram`}
            >
              <img src={video.img} alt={`Video cover: ${video.cover}`} width="540" height="960" />
              <span className="vplay">
                <Icon name="play" />
              </span>
              <small>Watch on Instagram</small>
            </a>
            <div>
              <div className="meta">
                <span>{series.name}</span>
                <span>
                  Video {video.n} of {series.videos.length}
                </span>
                {/months/.test(video.part || '') && <span>{video.part}</span>}
              </div>
              <h1 className="t-hero sm">{video.t}</h1>
              <p className="t-lg muted">{video.summary}</p>

              <h3 className="h3s">Tags</h3>
              <div className="meta">
                {video.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <h3 className="h3s">About this video</h3>
              {video.about.map((p) => (
                <p key={p} className="vabout">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="vfull">
            <h3 className="h3s">{video.pointsTitle}</h3>
            <div className="take vpoints">
              {video.points.map((p, k) => (
                <div key={p}>
                  <b>{k + 1}</b>
                  <span>{p}</span>
                </div>
              ))}
            </div>

            <div className="cta" style={{ marginTop: 26 }}>
              <Btn href={video.url}>Watch on Instagram</Btn>
              <Btn kind="g">Book a free 30-min clarity call</Btn>
            </div>

            <div className="vnav">
              {prev ? (
                <Link to={`/series/${series.id}/${prev.n}`}>← {prev.t}</Link>
              ) : (
                <span />
              )}
              {next ? <Link to={`/series/${series.id}/${next.n}`}>{next.t} →</Link> : <span />}
            </div>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead title={`More from the ${series.name}`} />
          <div className="sgrid">
            {more.map((v) => (
              <VideoCard key={v.n} series={series} video={v} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
