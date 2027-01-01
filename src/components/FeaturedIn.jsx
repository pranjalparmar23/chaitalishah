import Icon from './Icon.jsx'
import { associations } from '../data/content.js'
import msfi from '../assets/logos/msfi.png'
import rbt from '../assets/logos/right-brainy-tots.jpg'
import brainCarnival from '../assets/logos/brain-carnival.jpg'
import sanatanSanskar from '../assets/logos/sanatan-sanskar.jpg'
import worldMemory from '../assets/logos/world-memory.jpg'
import nationalMemory from '../assets/logos/national-memory.png'
import hub from '../assets/logos/conscious-creation-hub.jpg'

const LOGOS = { msfi, rbt, brainCarnival, sanatanSanskar, worldMemory, nationalMemory, hub }

function Item({ item, hidden }) {
  const src = item.logo ? LOGOS[item.logo] : null
  return (
    <span className="assoc" aria-hidden={hidden ? 'true' : undefined}>
      {src ? (
        <img className={`alogo${item.big ? ' big' : ''}`} src={src} alt={hidden ? '' : `${item.name} logo`} />
      ) : (
        <span className="alogo ph-logo">
          <Icon name="award" />
        </span>
      )}
      {item.name}
    </span>
  )
}

export default function FeaturedIn() {
  return (
    <div className="featuredin">
      <span className="lbl">Proudly associated with</span>
      <div className="logos">
        <div className="track">
          {associations.map((a) => (
            <Item key={a.name} item={a} />
          ))}
          {associations.map((a) => (
            <Item key={`${a.name}-2`} item={a} hidden />
          ))}
        </div>
      </div>
    </div>
  )
}
