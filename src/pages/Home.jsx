import { Link } from 'react-router-dom'
import Sprig from '../components/Sprig.jsx'
import Btn from '../components/Btn.jsx'
import Icon from '../components/Icon.jsx'
import Stats from '../components/Stats.jsx'
import SectionHead from '../components/SectionHead.jsx'
import PregnancyCard from '../components/PregnancyCard.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import FeaturedIn from '../components/FeaturedIn.jsx'
import CtaBand from '../components/CtaBand.jsx'
import ViewAll from '../components/ViewAll.jsx'
import heroImg from '../assets/hero.jpg'
import { site, pregnancySeries, parentReviews, reviewReels, nodeColors, INSTAGRAM_REELS_URL } from '../data/content.js'

const angle = (i) => ((-90 + (i * 360) / 7) * Math.PI) / 180
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export default function Home() {
  return (
    <>
      <section className="hero">
        <Sprig className="a" />
        <Sprig className="b" />
        <div className="wrap">
          <div className="hg">
            <div className="t hero-in">
              <span className="badge brand">
                {site.brand} · {site.bt}
              </span>
              <h1 className="t-hero">{site.name}</h1>
              <p className="role">{site.role}</p>
              <p className="t-lg lede">{site.lede}</p>
              <div className="cta">
                <Btn>{site.cta1}</Btn>
                <Btn kind="g" to="/series">
                  {site.cta2}
                </Btn>
              </div>
              <Stats />
            </div>
            <div className="ring">
              <svg className="orbit" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="43" fill="none" stroke="#46503d" strokeOpacity=".4" strokeDasharray="1.2 2.4" />
              </svg>
              {site.pillars.map((p, i) => (
                <span
                  key={p}
                  className="node"
                  data-n={p}
                  aria-label={`Pillar ${i + 1}: ${p}`}
                  style={{
                    left: `${50 + 43 * Math.cos(angle(i))}%`,
                    top: `${50 + 43 * Math.sin(angle(i))}%`,
                    background: nodeColors[i],
                  }}
                >
                  {i + 1}
                </span>
              ))}
              <div className="ph">
                <img src={heroImg} alt="Chaitali Shah, founder of Right Brainy Tots" width="760" height="760" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ritual" id="pillars">
        <div className="wrap">
          <div>
            <b>The 15-minute daily ritual</b>
            <small>7 pillars, one simple plan, resets every 7 days</small>
          </div>
          <div className="days" aria-hidden="true">
            {DAYS.map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead badge="Why I Do This" icon="heart" title={site.vision} className="vis" />
          <div className="bento">
            {site.cards.map((c, i) => (
              <article key={c.k} className={`bx bx${i + 1}`}>
                <span className="vl">{c.l}</span>
                <div className="vic">
                  <Icon name={c.i} />
                </div>
                <span className="vk">{c.k}</span>
                <p>{c.d}</p>
              </article>
            ))}
          </div>
          <div className="pillrow" aria-label="The 7 pillars">
            {site.pillars.map((p, i) => (
              <span key={p}>
                <b>{i + 1}</b>
                {p}
              </span>
            ))}
          </div>
          <ViewAll to="/about">Learn more about my journey</ViewAll>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead
            badge="Learn With Me"
            icon="play"
            title="The Pregnancy Series"
            sub="7 videos on how a mother’s habits shape her baby’s brain"
          />
          <div className="hs">
            {pregnancySeries.map((r) => (
              <PregnancyCard key={r.n} reel={r} />
            ))}
          </div>
          <div className="cta" style={{ justifyContent: 'center' }}>
            <Btn href={INSTAGRAM_REELS_URL}>Watch all videos on Instagram</Btn>
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--s100)' }}>
        <div className="wrap">
          <SectionHead badge="Loved by Parents" icon="star" title="What parents say" />
          <div className="rwrap rhome">
            {parentReviews.map((r) => (
              <ReviewCard key={r.t} review={r} />
            ))}
            <article className="rcard rmore">
              <span className="rplay" aria-hidden="true">
                ▶
              </span>
              <p className="rt">Hear parents in their own words</p>
              <p className="rsub">{reviewReels.length} video reviews from Right Brainy Tots parents.</p>
              <Link className="more" to="/reviews">
                Watch the video reviews <span className="arr">→</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="sec assoc-sec">
        <div className="wrap">
          <FeaturedIn />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
