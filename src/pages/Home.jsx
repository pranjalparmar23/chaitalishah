import Sprig from '../components/Sprig.jsx'
import Btn from '../components/Btn.jsx'
import Icon from '../components/Icon.jsx'
import Stats from '../components/Stats.jsx'
import { pillarPhotos } from '../data/pillarPhotos.js'
import SectionHead from '../components/SectionHead.jsx'
import PregnancyCard from '../components/PregnancyCard.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import FeaturedIn from '../components/FeaturedIn.jsx'
import CtaBand from '../components/CtaBand.jsx'
import ViewAll from '../components/ViewAll.jsx'
import heroImg from '../assets/hero.jpg'
import { site, pregnancySeries, parentReviews, nodeColors, INSTAGRAM_REELS_URL } from '../data/content.js'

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
                <circle cx="50" cy="50" r="43" fill="none" stroke="#55924c" strokeOpacity=".7" strokeDasharray="1.2 2.4" />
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
                <img src={heroImg} alt="Chaittali Shahh, founder of Right Brainy Tots" width="1000" height="1000" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ritual">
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
          <ViewAll to="/about">Learn more about my journey</ViewAll>
        </div>
      </section>

      <section className="sec pillsec" id="pillars">
        <div className="wrap">
          <SectionHead
            badge="The framework"
            icon="pillars"
            title="The 7 Pillars"
            sub="Every activity Chaittali shares is built on seven pillars that cover the whole child. The 15-minute daily ritual moves through all seven across a 7-day plan, so nothing gets missed."
          />
          <ol className="pcols">
            {site.pillars.map((p, i) => (
              <li key={p} className="pcol">
                <span className="pcol-cap" />
                <div className="pcol-body">
                  <div className="pcol-photo">
                    <img src={pillarPhotos[i].src} alt={pillarPhotos[i].alt} loading="lazy" decoding="async" style={{ objectPosition: pillarPhotos[i].pos }} />
                  </div>
                  <h3>{p}</h3>
                  <p>{site.pillarNotes[i]}</p>
                </div>
                <span className="pcol-base" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead
            badge="Learn With Me"
            icon="book"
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
          <div className="rgrid">
            {parentReviews.map((r) => (
              <ReviewCard key={r.t} review={r} />
            ))}
          </div>
          <ViewAll to="/reviews">Read more parent reviews</ViewAll>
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
