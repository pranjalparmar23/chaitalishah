import Badge from '../components/Badge.jsx'
import Sprig from '../components/Sprig.jsx'
import Icon from '../components/Icon.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { reviewReels, socials } from '../data/content.js'

const INSTAGRAM_URL = socials.find((s) => s[0] === 'instagram')?.[2]

export default function Reviews() {
  return (
    <>
      <section className="phead">
        <Sprig style={{ right: -20, top: -20, width: 220, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <Badge icon="star">Loved by Parents</Badge>
          <h1 className="t-hero sm">Trusted by parents and children</h1>
          <p className="t-lg muted">
            Hear it from the parents themselves. Each video is a Right Brainy Tots parent sharing their own experience.
          </p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 38 }}>
        <div className="wrap">
          <div className="vrgrid">
            {reviewReels.map((r) => (
              <a
                className="vrcard"
                key={r.n}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${r.t}: watch on Instagram`}
              >
                <div className="vrtop">
                  <span className="vrno">{String(r.n).padStart(2, '0')}</span>
                  <span className="vrplay" aria-hidden="true">
                    <Icon name="play" />
                  </span>
                  <span className="vrtag">Video review</span>
                </div>
                <div className="vrbody">
                  <h2>{r.t}</h2>
                  <p>{r.d}</p>
                  <span className="vrgo">
                    Watch on Instagram <span className="arr">→</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
          <p className="vrnote">
            Videos are shared on the Right Brainy Tots Instagram page. You can also{' '}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              follow Chaitali on Instagram
            </a>
            .
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
