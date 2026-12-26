import { site } from '../data/content.js'

export default function Stats() {
  return (
    <div className="stats">
      {site.stats.map(([n, l]) => (
        <div className="stat" key={l}>
          <b>{n}</b>
          <span>{l}</span>
        </div>
      ))}
    </div>
  )
}
