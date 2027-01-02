import { Fragment } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Btn from '../components/Btn.jsx'
import Sprig from '../components/Sprig.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { blogPosts } from '../data/blog.js'
import { blogCovers } from '../data/blogCovers.js'

const TOKEN_RE = /(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)]+\)|https?:\/\/[^\s)]+)/g
const LINK_RE = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/

// Plain text, with **bold**, [label](address) links and bare web addresses understood.
function Text({ children }) {
  return children.split(TOKEN_RE).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    const m = LINK_RE.exec(part)
    const [label, href] = m ? [m[1], m[2]] : [part, part]
    return (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    )
  })
}

function Block({ b }) {
  if (b.k === 'quote') return <blockquote className="bquote"><Text>{b.t}</Text></blockquote>
  if (b.k === 'note') return <p className="bnote"><Text>{b.t}</Text></p>
  if (b.k === 'lead') return <p className="blead"><Text>{b.t}</Text></p>
  if (b.k === 'h') return <h2><Text>{b.t}</Text></h2>
  if (b.k === 'label') return <h3><Text>{b.t}</Text></h3>
  if (b.k === 'ul')
    return (
      <ul>
        {b.items.map((t) => (
          <li key={t}><Text>{t}</Text></li>
        ))}
      </ul>
    )
  return <p><Text>{b.t}</Text></p>
}

export default function BlogPost() {
  const { slug } = useParams()
  const i = blogPosts.findIndex((p) => p.slug === slug)
  if (i < 0) return <Navigate to="/blog" replace />
  const post = blogPosts[i]
  const newer = blogPosts[i - 1]
  const older = blogPosts[i + 1]
  const feature = post.kind === 'feature'
  const cover = blogCovers[post.slug]

  return (
    <>
      <section className="phead">
        <Sprig style={{ right: -20, top: -20, width: 200, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <div className="crumb">
            <Link to="/blog">Blog</Link>/<span>{post.tag}</span>
          </div>
          <h1 className="t-hero sm bh1">{post.title}</h1>
          <div className="meta">
            <span>{post.date}</span>
            <span>{post.mins} min read</span>
            <span>{feature ? 'A feature by IIDE' : 'By Chaittali Shah'}</span>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 38 }}>
        <div className="wrap">
          {cover && (
            <figure className="bcover">
              <img src={cover.src} alt={cover.alt} style={cover.pos ? { objectPosition: cover.pos } : undefined} />
              {cover.credit && (
                <figcaption>
                  {cover.credit[3] ?? (cover.credit[2] ? '' : 'Stock photo by ')}
                  <a href={cover.credit[1]} target="_blank" rel="noopener noreferrer">
                    {cover.credit[0]}
                  </a>
                  {cover.credit[2] ? ` ${cover.credit[2]}` : ' on Unsplash'}
                </figcaption>
              )}
            </figure>
          )}
          <article className="bpost">
            {post.body.map((b, k) => (
              <Block key={k} b={b} />
            ))}
            {!post.noSource && (
              <aside className="bsrc">
                <div>
                  <strong>{feature ? 'Originally posted by IIDE on Instagram' : 'Originally published on Blogspot'}</strong>
                  <span>
                    {feature
                      ? `${post.date}. This is IIDE’s feature about Chaittali, not one of her own posts. The photos and caption belong to IIDE.`
                      : `${post.date}. Read it in its original place, on Chaittali’s blog.`}
                  </span>
                </div>
                <Btn kind="g" href={post.source}>
                  {feature ? 'View on Instagram' : 'Read on Blogspot'}
                </Btn>
              </aside>
            )}
          </article>

          <nav className="bnav" aria-label="More posts">
            {newer ? (
              <Link to={`/blog/${newer.slug}`}>
                <small>← Newer post</small>
                <span>{newer.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {older ? (
              <Link to={`/blog/${older.slug}`} className="next">
                <small>Older post →</small>
                <span>{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
          <p className="bfoot">
            <Link to="/blog">← Back to all posts</Link>
          </p>
        </div>
      </section>
      <CtaBand variant="blog" />
    </>
  )
}
