import { Link, Navigate, useParams } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Sprig from '../components/Sprig.jsx'
import CtaBand from '../components/CtaBand.jsx'
import BrandCard from '../components/BrandCard.jsx'
import { brandPages } from '../data/brands.js'

// A brand she has collaborated with more than once: every collaboration, each with its own button to the reel or post.
export default function BrandPage() {
  const { slug } = useParams()
  const brand = brandPages.find((b) => b.slug === slug)
  if (!brand) return <Navigate to="/achievements" replace />
  return (
    <>
      <section className="phead ach-head">
        <Sprig style={{ right: -20, top: -20, width: 220, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <Link className="bcrumb" to="/achievements#brands">
            ← All achievements
          </Link>
          <Badge icon="trophy">Brand collaborations</Badge>
          <h1 className="t-hero sm">{brand.name}</h1>
          <p className="t-lg muted">{brand.blurb}</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 28 }}>
        <div className="wrap">
          <div className="brands-grid">
            {brand.collabs.map((c) => (
              <BrandCard
                key={c.reel}
                img={c.img}
                pos={c.pos}
                alt={c.alt}
                artText={c.title}
                kick={c.kick}
                title={c.title}
                text={c.d}
                href={c.reel}
                label="View on Instagram"
              />
            ))}
          </div>
        </div>
      </section>
      <CtaBand variant="achievements" />
    </>
  )
}
