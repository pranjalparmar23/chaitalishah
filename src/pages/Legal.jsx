import Sprig from '../components/Sprig.jsx'
import { legalDocs } from '../data/legal.js'

// Privacy Policy and Terms of Use: plain reading pages. The wording lives in src/data/legal.js.
export default function Legal({ doc }) {
  const d = legalDocs[doc]
  return (
    <>
      <section className="phead">
        <Sprig style={{ right: -20, top: -20, width: 200, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <h1 className="t-hero sm">{d.title}</h1>
          <p className="t-lg muted">Last updated: {d.updated}</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 38 }}>
        <div className="wrap">
          <article className="legal">
            {d.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
            {d.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.blocks.map((b, i) =>
                  b.ul ? (
                    <ul key={i}>
                      {b.ul.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i}>{b.p}</p>
                  ),
                )}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  )
}
