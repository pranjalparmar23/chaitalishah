import { Link, useParams } from 'react-router-dom'
import Btn from '../components/Btn.jsx'
import Icon from '../components/Icon.jsx'
import SectionHead from '../components/SectionHead.jsx'
import SeriesCard from '../components/SeriesCard.jsx'
import { site, reels } from '../data/content.js'
import { pad, coverStyle } from '../lib/helpers.js'

const REEL_3_BODY =
  'For a long time I kept asking one question: what does my son need at each age? So I put everything I learned into 7 simple areas. I call them my 7 pillars, and they all fit into a 15-minute daily plan.'

const WATCH_ON = [
  ['Instagram', 'https://www.instagram.com/chaittali_shahh'],
  ['YouTube', 'https://youtube.com/@chaitalikothari478'],
  ['Facebook', 'https://www.facebook.com/chaitalikothari'],
]

export default function Episode() {
  const { n } = useParams()
  const reel = reels.find((x) => x.n === Number(n)) || reels[0]
  const i = reels.indexOf(reel)
  const body = reel.n === 3 ? REEL_3_BODY : reel.d

  return (
    <>
      <section className="sec">
        <div className="wrap">
          <div className="crumb">
            <Link to="/series">Series</Link>/<Link to="/series">{reel.tk}</Link>/<span>Reel {reel.n}</span>
          </div>
          <div className="ep" style={{ marginTop: 22 }}>
            <div className="player" style={coverStyle(i)}>
              <span className="rn">{pad(reel.n)}</span>
              <span className="play">
                <Icon name="play" />
              </span>
              <small>Vertical reel · watch on Instagram</small>
            </div>
            <div>
              <div className="meta">
                <span>Reel {pad(reel.n)}</span>
                <span>{reel.tk}</span>
              </div>
              <h1 className="t-hero sm">{reel.t}</h1>
              <p className="t-lg muted">{body}</p>
              <h3 className="h3s">The 7 pillars behind every reel</h3>
              <div className="take">
                {site.pillars.map((p, k) => (
                  <div key={p}>
                    <b>{k + 1}</b>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
              <h3 className="h3s">Watch on</h3>
              <div className="share">
                {WATCH_ON.map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                    {name}
                  </a>
                ))}
              </div>
              <div className="cta">
                <Btn href="https://www.instagram.com/chaittali_shahh">Comment PLAN for a free 20-min clarity call</Btn>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead title="You might also enjoy" numbered={false} />
          <div className="sgrid">
            {reels
              .filter((x) => x !== reel)
              .slice(0, 3)
              .map((x) => (
                <SeriesCard key={x.n} reel={x} index={reels.indexOf(x)} />
              ))}
          </div>
        </div>
      </section>
    </>
  )
}
