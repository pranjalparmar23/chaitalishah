import Badge from '../components/Badge.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Sprig from '../components/Sprig.jsx'
import Icon from '../components/Icon.jsx'
import CtaBand from '../components/CtaBand.jsx'
import MbaArt from '../components/MbaArt.jsx'
import BrandCard from '../components/BrandCard.jsx'
import { achievementGroups, achievementFeatures } from '../data/content.js'
import { brands, brandHasPage, brandPath } from '../data/brands.js'

export default function Achievements() {
  return (
    <>
      <section className="phead ach-head">
        <Sprig style={{ right: -20, top: -20, width: 220, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <Badge icon="trophy">Milestones &amp; Honours</Badge>
          <h1 className="t-hero sm">What I have achieved</h1>
          <p className="t-lg muted">
            A path of choosing passion over a conventional career, to nurture the next generation, one family at a
            time.
          </p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="achf-list">
            {achievementFeatures.map((f, i) => {
              // full-width cards don't count when the rest alternate left and right
              const side = achievementFeatures.slice(0, i).filter((x) => !x.wide).length
              return (
              <article className={`achf${f.wide ? ' wide' : ''}${!f.wide && side % 2 ? ' flip' : ''}`} key={f.id}>
                <figure className="achf-photo" style={{ '--ar': f.ratio }}>
                  {f.art === 'mba' ? (
                    <MbaArt />
                  ) : (
                    <img src={f.img} alt={f.cap} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
                  )}
                  {f.art !== 'mba' && <figcaption>{f.cap}</figcaption>}
                </figure>
                <div className="achf-body">
                  <span className="kick">{f.kick}</span>
                  <h2>{f.t}</h2>
                  <p>{f.d}</p>
                  <div className="achf-foot">
                    <span className="achf-y">{f.y}</span>
                    {f.link && (
                      <a className="lnk" href={f.link[1]} target="_blank" rel="noopener noreferrer">
                        {f.link[0]} →
                      </a>
                    )}
                  </div>
                </div>
              </article>
              )
            })}
          </div>
          <div className="brands" id="brands">
            <SectionHead
              badge="Collaborations"
              icon="users"
              title="Brands I have collaborated with"
              sub="Workshops, events and products I have shared with families, each with the reel to see it in action."
              className="brands-head"
            />
            <div className="brands-grid">
              {brands.map((b) => {
                const first = b.collabs.find((c) => c.img) || b.collabs[0]
                const multi = brandHasPage(b)
                return (
                  <BrandCard
                    key={b.slug}
                    img={first.img}
                    pos={first.pos}
                    alt={first.alt}
                    artText={b.name}
                    kick={multi ? `${b.collabs.length} collaborations` : first.kick}
                    title={b.name}
                    text={multi ? b.blurb : first.d}
                    to={multi ? brandPath(b) : undefined}
                    href={multi ? undefined : first.reel}
                    label={multi ? `View ${b.collabs.length} collaborations` : 'View on Instagram'}
                  />
                )
              })}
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
      <CtaBand variant="achievements" />
    </>
  )
}
