import { useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Sprig from '../components/Sprig.jsx'
import Btn from '../components/Btn.jsx'
import Icon from '../components/Icon.jsx'
import SeriesCard from '../components/SeriesCard.jsx'
import PregnancyCard from '../components/PregnancyCard.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { reels, pregnancySeries } from '../data/content.js'
import { coverStyle } from '../lib/helpers.js'

const TABS = ['All', 'My Story', 'Parent Questions', '1-Minute Fixes', 'Behind the Scenes']
const FEATURED = reels[0]

export default function Series() {
  const [filter, setFilter] = useState('All')
  const list = reels.filter((s) => filter === 'All' || s.tk === filter)

  const pick = (f) => {
    setFilter(f)
    const bar = document.querySelector('.filters')
    if (bar) window.scrollTo(0, bar.offsetTop - 90)
  }

  return (
    <>
      <section className="phead">
        <Sprig style={{ right: -20, top: -20, width: 220, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <Badge icon="play">Learn With Me</Badge>
          <h1 className="t-hero sm">Watch &amp; Learn</h1>
          <p className="t-lg muted">
            30 short reels in three takes: my story, your questions answered, and real results. Start anywhere, or
            watch in order.
          </p>
          <span className="count">30 reels · 3 takes</span>
        </div>
      </section>
      <section className="sec" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <SectionHead
            badge="Pregnancy Series"
            icon="heart"
            title="7 reels for your baby’s brain, before birth"
            sub="Short videos for expecting moms, starting with part 1. Each one opens on Instagram."
          />
          <div className="sgrid">
            {pregnancySeries.map((r) => (
              <PregnancyCard key={r.n} reel={r} />
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <SectionHead title="More from the series" />
          <div className="filters" role="group" aria-label="Filter reels">
            {TABS.map((f) => (
              <button
                key={f}
                className={`fchip${f === filter ? ' on' : ''}`}
                aria-pressed={f === filter}
                onClick={() => pick(f)}
              >
                {f}
              </button>
            ))}
          </div>

          {filter === 'All' && (
            <Link className="feat" to={`/episode/${FEATURED.n}`}>
              <div className="cwrap">
                <div className="cover" style={coverStyle(0)}>
                  <span className="play" style={{ width: 72, height: 72 }}>
                    <Icon name="play" />
                  </span>
                </div>
              </div>
              <div className="fb">
                <span className="count">Reel {FEATURED.n} · My Story</span>
                <h2 className="t-display">{FEATURED.t}</h2>
                <p className="t-lg muted">{FEATURED.d}</p>
                <span className="btn btn-p">
                  Watch this reel<span className="arr">→</span>
                </span>
              </div>
            </Link>
          )}

          <div className="sgrid">
            {list
              .filter((s) => filter !== 'All' || s.n !== FEATURED.n)
              .map((s) => (
                <SeriesCard key={s.n} reel={s} index={reels.indexOf(s)} />
              ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <Btn kind="g" href="https://www.instagram.com/chaittali_shahh">
              See all 30 reels on Instagram
            </Btn>
          </div>
        </div>
      </section>
    </>
  )
}
