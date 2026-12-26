import Sprig from '../components/Sprig.jsx'
import Btn from '../components/Btn.jsx'
import Icon from '../components/Icon.jsx'
import Stats from '../components/Stats.jsx'
import SectionHead from '../components/SectionHead.jsx'
import SeriesCard from '../components/SeriesCard.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import FeaturedIn from '../components/FeaturedIn.jsx'
import CtaBand from '../components/CtaBand.jsx'
import ViewAll from '../components/ViewAll.jsx'
import heroImg from '../assets/hero.jpg'
import { site, reels, reviews, nodeColors } from '../data/content.js'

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
              <span className="badge">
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
                <img src={heroImg} alt="Chaitali Shah, founder of the Right Brain Ritual Method" width="760" height="760" />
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
          <SectionHead badge="The Vision" title={site.vision} className="ctr vis" />
          <div className="bento">
            {site.cards.map((c, i) => (
              <article key={c.k} className={`bx bx${i + 1}`}>
                <div className="vic">
                  <Icon name={c.i} />
                </div>
                <span className="vk">{c.k}</span>
                <small className="vl">{c.l}</small>
                <h3 className="t-title">{c.t}</h3>
                <p>{c.d}</p>
                <span className="bn" aria-hidden="true">
                  0{i + 1}
                </span>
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
          <div style={{ textAlign: 'center' }}>
            <ViewAll to="/about">Learn more about my journey</ViewAll>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead badge="Watch & Learn" title="Follow the series, one step at a time" />
          <div className="hs">
            {reels.slice(0, 6).map((s, i) => (
              <SeriesCard key={s.n} reel={s} index={i} latest={i === 0} />
            ))}
          </div>
          <ViewAll to="/series">View all series</ViewAll>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--s100)' }}>
        <div className="wrap">
          <SectionHead badge="Reviews" title="What parents say" />
          <div className="rwrap">
            {reviews.slice(0, 3).map((r) => (
              <ReviewCard key={r.n} review={r} />
            ))}
          </div>
          <ViewAll to="/reviews">Read all reviews</ViewAll>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <FeaturedIn />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
