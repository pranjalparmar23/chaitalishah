import Icon from './Icon.jsx'
import { associations } from '../data/content.js'

export default function FeaturedIn() {
  const items = [...associations, ...associations]
  return (
    <div className="featuredin">
      <span className="lbl">Proudly associated with</span>
      <div className="logos">
        <div className="track">
          {items.map((m, i) => (
            <span key={i} aria-hidden={i >= associations.length ? 'true' : undefined}>
              <Icon name="award" />
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
