import Badge from '../components/Badge.jsx'
import Sprig from '../components/Sprig.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { moreReviews } from '../data/content.js'

export default function Reviews() {
  return (
    <>
      <section className="phead">
        <Sprig style={{ right: -20, top: -20, width: 220, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <Badge icon="star">Loved by Parents</Badge>
          <h1 className="t-hero sm">Trusted by parents and children</h1>
          <p className="t-lg muted">In their own words: what Right Brainy Tots parents have shared about their children.</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 38 }}>
        <div className="wrap">
          <div className="rgrid">
            {moreReviews.map((r) => (
              <ReviewCard key={r.t + r.w + r.n} review={r} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand variant="reviews" />
    </>
  )
}
