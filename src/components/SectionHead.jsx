import Badge from './Badge.jsx'
import SeriesMark from './SeriesMark.jsx'

export default function SectionHead({ badge, icon, title, sub, className = '', plain = false }) {
  return (
    <div className={`shead ${className}`.trim()}>
      {badge && (plain ? <SeriesMark>{badge}</SeriesMark> : <Badge icon={icon}>{badge}</Badge>)}
      <h2 className="t-display">{title}</h2>
      {sub && <p className="t-lg muted">{sub}</p>}
    </div>
  )
}
