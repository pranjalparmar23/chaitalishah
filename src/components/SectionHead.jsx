export default function SectionHead({ badge, title, sub, className = '' }) {
  return (
    <div className={`shead ${className}`.trim()}>
      {badge && <span className="badge">{badge}</span>}
      <h2 className="t-display">{title}</h2>
      {sub && <p className="t-lg muted">{sub}</p>}
    </div>
  )
}
