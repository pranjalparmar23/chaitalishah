import Sprig from '../components/Sprig.jsx'
import Icon from '../components/Icon.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { site, achievementGroups } from '../data/content.js'

export default function Achievements() {
  return (
    <>
      <section className="phead ach-head">
        <Sprig style={{ right: -20, top: -20, width: 220, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <span className="badge">
            <Icon name="award" />
            Achievements
          </span>
          <h1 className="t-hero sm">What I have achieved</h1>
          <p className="t-lg muted">
            A path of choosing passion over a conventional career, to nurture the next generation, one family at a
            time.
          </p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 'clamp(28px,4vw,52px)' }}>
        <div className="wrap">
          <div className="statband">
            {site.stats.map(([n, l]) => (
              <div key={l}>
                <b>{n}</b>
                <span>{l}</span>
              </div>
            ))}
          </div>
          <div className="spot">
            <div className="vic">
              <Icon name="award" />
            </div>
            <div>
              <span className="kick">National recognition</span>
              <h2>Executive Member, Memory Sports Federation of India</h2>
              <p>Listed among the Executive Members of the national memory sports body.</p>
              <a className="lnk" href="https://www.msf-india.org/team-3" target="_blank" rel="noopener noreferrer">
                See my profile on msf-india.org →
              </a>
            </div>
          </div>
          {achievementGroups.map((g) => (
            <div className="agroup" key={g.g}>
              <h2 className="glabel">{g.g}</h2>
              <ol className="alist">
                {g.items.map((a) => (
                  <li key={a.t}>
                    <div className="vic">
                      <Icon name={a.i} />
                    </div>
                    <div>
                      <h3>{a.t}</h3>
                      <p>{a.d}</p>
                    </div>
                    <span className="yr">{a.y}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  )
}
