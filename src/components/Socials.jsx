import { socials } from '../data/content.js'

export default function Socials({ style }) {
  return (
    <div className="soc" style={style}>
      {socials.map(([short, name, url]) => (
        <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
          {short}
        </a>
      ))}
    </div>
  )
}
