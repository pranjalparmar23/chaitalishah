import Badge from '../components/Badge.jsx'
import Sprig from '../components/Sprig.jsx'
import Btn from '../components/Btn.jsx'
import PregnancyCard from '../components/PregnancyCard.jsx'
import { brainSeries, INSTAGRAM_REELS_URL } from '../data/content.js'

export default function Series() {
  return (
    <>
      <section className="phead">
        <Sprig style={{ right: -20, top: -20, width: 220, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <Badge icon="play">Learn With Me</Badge>
          <h1 className="t-hero sm">Watch &amp; Learn</h1>
          <p className="t-lg muted">
            The Brain Development Series: 8 short videos on how everyday play, movement, music and talk build your
            child’s brain. Start with the intro, then watch in order.
          </p>
          <span className="count">8 videos</span>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="sgrid">
            {brainSeries.map((r) => (
              <PregnancyCard key={r.n} reel={r} series="Brain Development Series" />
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
