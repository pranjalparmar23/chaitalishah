import Sprig from '../components/Sprig.jsx'
import Badge from '../components/Badge.jsx'
import Btn from '../components/Btn.jsx'
import Icon from '../components/Icon.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Socials from '../components/Socials.jsx'
import portrait from '../assets/portrait.jpg'
import { site, chapters, values } from '../data/content.js'

export default function About() {
  return (
    <>
      <section className="sec about-hero">
        <Sprig style={{ right: -20, top: -10, width: 230, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <div className="ah">
            <div className="aht hero-in">
              <Badge icon="leaf">Meet Chaitali</Badge>
              <h1 className="t-hero sm">{site.name}</h1>
              <p className="role script" style={{ fontSize: 'clamp(1.3rem,2.6vw,1.9rem)', color: 'var(--o800)' }}>
                {site.role}
              </p>
              <p className="t-lg">
                I started as a confused mom with one baby and no plan. Today I help parents turn simple everyday
                moments into brain-building ones.
              </p>
              <div className="cta">
                <Btn>{site.cta1}</Btn>
                <Btn kind="g" href="https://www.instagram.com/chaittali_shahh">
                  Follow along
                </Btn>
              </div>
            </div>
            <div className="arch">
              <img src={portrait} alt="Portrait of Chaitali Shah" width="720" height="990" />
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead badge="My Journey" icon="sprout" title="From a confused mom to a confident brain coach" />
          <div className="chapters">
            {chapters.map((c, i) => (
              <article className="chap" key={c.t}>
                <span className="cn">0{i + 1}</span>
                <h3 className="t-title">{c.t}</h3>
                <p>{c.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec quote">
        <Sprig style={{ left: -30, bottom: -50, width: 240 }} />
        <div className="wrap">
          <span className="qi">
            <Icon name="quote" />
          </span>
          <blockquote>
            Every child is born with extraordinary potential. All they need is the right opportunities, guidance and
            a strong foundation.
          </blockquote>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead badge="What Guides Me" icon="compass" title="My approach to work and life" />
          <div className="vals">
            {values.map((v) => (
              <div className="val" key={v.t}>
                <div className="vic">
                  <Icon name={v.i} />
                </div>
                <h3 className="t-title">{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="ctaband">
            <Sprig style={{ right: -30, bottom: -40, width: 220, transform: 'rotate(-10deg)' }} />
            <h2 className="t-display">Let’s connect</h2>
            <p className="t-lg">
              Follow along for simple, age-wise brain activities, or book a free 20-minute clarity call.
            </p>
            <div className="cta">
              <Btn kind="w">{site.cta1}</Btn>
              <Btn kind="gw" to="/series">
                Watch the series
              </Btn>
            </div>
            <Socials style={{ justifyContent: 'center', marginTop: 24 }} />
          </div>
        </div>
      </section>
    </>
  )
}
