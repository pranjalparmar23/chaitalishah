import BrandIcon from './BrandIcon.jsx'
import { socials } from '../data/content.js'

export default function Socials({ style }) {
  return (
    <div className="soc" style={style}>
      {socials.map(([icon, name, url]) => (
        <a
          key={name}
          href={url}
          {...(url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
          aria-label={name}
          data-name={name}
        >
          <BrandIcon name={icon} />
        </a>
      ))}
    </div>
  )
}
