import Badge from '../components/Badge.jsx'
import Sprig from '../components/Sprig.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { reviews } from '../data/content.js'

export default function Reviews() {
  return (
    <>
      <section className="phead">
        <Sprig style={{ right: -20, top: -20, width: 220, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <Badge icon="star">Loved by Parents</Badge>
          <h1 className="t-hero sm">Trusted by parents and children</h1>
          <p className="t-lg muted">Kind words from moms and students who have learned with me.</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 38 }}>
        <div className="wrap">
          <div className="rwrap">
            {reviews.map((r) => (
              <ReviewCard key={r.n} review={r} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
