import Badge from './Badge.jsx'

export default function SectionHead({ badge, icon, title, sub, className = '' }) {
  return (
    <div className={`shead ${className}`.trim()}>
      {badge && <Badge icon={icon}>{badge}</Badge>}
      <h2 className="t-display">{title}</h2>
      {sub && <p className="t-lg muted">{sub}</p>}
    </div>
  )
}
