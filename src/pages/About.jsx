import { useState } from 'react'
import Sprig from '../components/Sprig.jsx'
import Badge from '../components/Badge.jsx'
import Btn from '../components/Btn.jsx'
import Icon from '../components/Icon.jsx'
import SectionHead from '../components/SectionHead.jsx'
import pregnancyPic from '../assets/roadmap/pregnancy.jpg'
import newbornPic from '../assets/roadmap/newborn.jpg'
import infantPic from '../assets/roadmap/toddler.jpg'
import classPic from '../assets/roadmap/learner.jpg'
import skillsPic from '../assets/roadmap/skills.jpg'
import portrait from '../assets/portrait-about.jpg'
import { site, values, HUB_URL, HUB_PRICE, HUB_TERMS, WHATSAPP_URL, WHATSAPP_NUMBER } from '../data/content.js'
import { aboutIntro, story, journey, finale, purpose, future } from '../data/about.js'

// One stop on the My Journey timeline. The first paragraphs show; the rest opens with "Read more".
function Stop({ c, side }) {
  const [open, setOpen] = useState(false)
  const hasMore = Boolean(c.more?.length)
  return (
    <li className={`tl-item ${side}`}>
      <span className="tl-node" aria-hidden="true">
        <Icon name={c.icon} />
      </span>
      <article className="tcard">
        <span className="tyear">{c.years}</span>
        <h3 className="ttitle">{c.title}</h3>
        <p className="tsub">{c.sub}</p>
        {c.lead.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {hasMore && open && c.more.map((p) => <p key={p}>{p}</p>)}
        {c.programs && (
          <div className="tprogs">
            {c.programs.map((g) => (
              <div className="tprog" key={g.n}>
                <span className="tage">{g.age}</span>
                <h4>{g.n}</h4>
                <p>{g.d}</p>
              </div>
            ))}
          </div>
        )}
        {c.after && <p className="tafter">{c.after}</p>}
        {hasMore && (
          <button type="button" className="tmore" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? 'Show less' : 'Read more'}
            <span className="arr">{open ? '↑' : '↓'}</span>
          </button>
        )}
      </article>
      <aside className="taside">
        <div className="tstat">
          <b>{c.stat[0]}</b>
          <span>{c.stat[1]}</span>
        </div>
        {c.highlight && <p className="thl">{c.highlight}</p>}
        {c.points && (
          <div className="tpoints">
            <b>{c.pointsTitle}</b>
            <ul>
              {c.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        )}
        {c.quote && <blockquote className="tquote">{c.quote}</blockquote>}
      </aside>
    </li>
  )
}

// Soft, warm pictures from Chaittali's own Conscious Creation Hub site, one for each stage of the roadmap.
const ROADMAP_ALT = {
  pregnancy: 'An expecting mother resting her hands on her belly beside a sunlit window',
  newborn: 'A newborn baby sleeping peacefully on soft cream bedding',
  toddler: 'A smiling baby in a cream knit sweater with their mother',
  learner: 'A smiling young child with bright eyes in a warm, sunlit room',
  skills: 'A parent reading a picture book with a young child in a library',
}
const ROADMAP_PHOTOS = { pregnancy: pregnancyPic, newborn: newbornPic, toddler: infantPic, learner: classPic, skills: skillsPic }

export default function About() {
  return (
    <div className="about-page">
      <section className="sec about-hero">
        <Sprig style={{ right: -20, top: -10, width: 230, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <div className="ah">
            <div className="aht hero-in">
              <Badge icon="leaf">Meet Chaittali</Badge>
              <h1 className="t-hero sm">{site.name}</h1>
              <p className="role script" style={{ fontSize: 'clamp(1.3rem,2.6vw,1.9rem)', color: 'var(--o800)' }}>
                {aboutIntro.tag}
              </p>
              <p className="t-lg">{aboutIntro.lead}</p>
              <ul className="achips">
                {aboutIntro.chips.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="cta">
                <Btn>{site.cta1}</Btn>
                <Btn kind="g" href="https://www.instagram.com/chaittali_shahh">
                  Follow along
                </Btn>
              </div>
            </div>
            <div className="arch">
              <img src={portrait} alt="Portrait of Chaittali Shahh" width="900" height="1200" />
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead badge="My Story" icon="book" title={story.title} />
          <div className="story">
            <div className="story-text">
              {story.paras.map((p) => (
                <p key={p} className="t-lg">
                  {p}
                </p>
              ))}
            </div>
            <dl className="story-facts">
              {story.facts.map(([n, l]) => (
                <div key={l}>
                  <dt>{n}</dt>
                  <dd>{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="sec journey-sec">
        <div className="wrap">
          <SectionHead
            badge="My Journey"
            icon="sprout"
            title="A journey of learning, discovering and transforming young minds"
          />
          <ol className="tl">
            {journey.map((c, i) => (
              <Stop key={c.years} c={c} side={i % 2 ? 'right' : 'left'} />
            ))}
            <li className="tl-item end">
              <span className="tl-node big" aria-hidden="true">
                <Icon name="compass" />
              </span>
              <article className="tfinale">
                <span className="tyear">{finale.when}</span>
                <h3 className="ttitle">{finale.title}</h3>
                <p className="tfi">{finale.intro}</p>
                <ul className="twas">
                  {finale.was.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
                <p className="ttoday">{finale.today}</p>
                <p>{finale.lesson}</p>
              </article>
            </li>
          </ol>
        </div>
      </section>

      <section className="sec purpose">
        <Sprig style={{ left: -30, bottom: -50, width: 240 }} />
        <div className="wrap">
          <span className="qi">
            <Icon name="heart" />
          </span>
          <h2 className="t-display">{purpose.title}</h2>
          {purpose.paras.map((p, i) => (
            <p key={p} className={i === 1 ? 'pbig' : ''}>
              {p}
            </p>
          ))}
          <p className="pclose">{purpose.close}</p>
          <p className="pend">{purpose.end}</p>
        </div>
      </section>

      <section className="sec future">
        <div className="wrap">
          <SectionHead badge={future.badge} icon="spark" title={future.title} sub={future.sub} />
          <ol className="roadmap">
            {future.stages.map((s) => (
              <li className="rm-stage" key={s.title}>
                <div className="rm-pic">
                  <img className="rm-photo" src={ROADMAP_PHOTOS[s.art]} alt={ROADMAP_ALT[s.art]} width="800" height={s.art === 'newborn' ? 1000 : 800} loading="lazy" decoding="async" />
                </div>
                <div className="rm-body">
                  <span className="rm-age">{s.age}</span>
                  <h3>{s.title}</h3>
                  <p>{s.d}</p>
                  <span className={`rm-status ${s.status}`}>{s.status === 'live' ? 'Live today' : 'In development'}</span>
                </div>
              </li>
            ))}
          </ol>
          <div className="cta" style={{ justifyContent: 'center', marginTop: 34 }}>
            <Btn>{site.cta1}</Btn>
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
            <h2 className="t-display">Are You Pregnant?</h2>
            <p className="t-lg">
              Conscious Creation Hub supports parents through pregnancy and the first 1,000 days of their child’s life.
            </p>
            <div className="cta">
              <Btn kind="w" href={HUB_URL}>
                Join Conscious Creation Hub · {HUB_PRICE}
              </Btn>
              <Btn kind="gw" href={WHATSAPP_URL}>
                WhatsApp {WHATSAPP_NUMBER}
              </Btn>
            </div>
            <p className="cta-note">{HUB_TERMS}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
