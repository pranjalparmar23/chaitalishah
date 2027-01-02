import { Link } from 'react-router-dom'
import Badge from '../components/Badge.jsx'
import Sprig from '../components/Sprig.jsx'
import BlogArt from '../components/BlogArt.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { blogPosts, BLOG_URL } from '../data/blog.js'

function Meta({ post }) {
  return (
    <small className="bmeta">
      {post.date} · {post.kind === 'feature' ? 'A feature by IIDE' : `${post.mins} min read`}
    </small>
  )
}

export default function Blog() {
  const [first, ...rest] = blogPosts
  return (
    <>
      <section className="phead">
        <Sprig style={{ right: -20, top: -20, width: 220, transform: 'rotate(200deg)' }} />
        <div className="wrap">
          <Badge icon="book">From the blog</Badge>
          <h1 className="t-hero sm">Chaittali’s blog</h1>
          <p className="t-lg muted">
            Her own posts on right brain education, child development and personal growth, plus a feature about her by IIDE.
            Each one links back to where it first appeared, except one that was lightly edited for privacy.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 38 }}>
        <div className="wrap">
          <Link className="bfeat" to={`/blog/${first.slug}`}>
            <BlogArt post={first} index={0} />
            <div className="bfeat-body">
              <span className="bkick">Start here</span>
              <Meta post={first} />
              <h2>{first.title}</h2>
              <p>{first.excerpt}</p>
              <span className="pwatch">
                Read the post <span className="arr">→</span>
              </span>
            </div>
          </Link>

          <div className={rest.length === 4 ? 'bgrid two' : 'bgrid'}>
            {rest.map((post, i) => (
              <Link className="bcard" key={post.slug} to={`/blog/${post.slug}`}>
                <BlogArt post={post} index={i + 1} />
                <div className="bcard-body">
                  <Meta post={post} />
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="pwatch">
                    Read the post <span className="arr">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <p className="bfoot">
            Her own posts were first published on her Blogspot blog.{' '}
            <a href={BLOG_URL} target="_blank" rel="noopener noreferrer">
              Visit the original blog
            </a>
            .
          </p>
        </div>
      </section>
      <CtaBand variant="blog" />
    </>
  )
}
