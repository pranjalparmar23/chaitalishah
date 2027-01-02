import Sprig from './Sprig.jsx'
import { blogCovers } from '../data/blogCovers.js'

// The picture area of a blog card: the post's cover photo with its tag on top. Without a photo it falls back to a soft
// green panel with a sprig and the year.
export default function BlogArt({ post, index = 0 }) {
  const cover = blogCovers[post.slug]
  if (cover) {
    return (
      <div className={`bart has-img${cover.tagTop ? ' tag-top' : ''}${cover.fit === 'contain' ? ' fit-contain' : ''}`}>
        <img src={cover.src} alt="" loading="lazy" decoding="async" style={cover.pos ? { objectPosition: cover.pos } : undefined} />
        <span className="btag">{post.tag}</span>
      </div>
    )
  }
  return (
    <div className="bart" style={{ '--bd': `${150 + (index % 4) * 22}deg` }} aria-hidden="true">
      <Sprig style={{ right: 18, bottom: -22, width: 120, transform: `rotate(${index % 2 ? 18 : -14}deg)` }} />
      <span className="byear">{post.date.split(' ')[1]}</span>
      <span className="btag">{post.tag}</span>
    </div>
  )
}
