import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Chatbot from './components/Chatbot.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Series from './pages/Series.jsx'
import Video from './pages/Video.jsx'
import Achievements from './pages/Achievements.jsx'
import BrandPage from './pages/BrandPage.jsx'
import Reviews from './pages/Reviews.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Legal from './pages/Legal.jsx'
import { applyMeta, metaForPath } from './lib/meta.js'

function sectionOf(pathname) {
  const seg = pathname.split('/')[1] || 'home'
  return seg
}

export default function App() {
  const { pathname, hash } = useLocation()
  const section = sectionOf(pathname)
  const active = section

  useEffect(() => {
    applyMeta(metaForPath(pathname))
  }, [pathname])

  // A link such as /#pillars scrolls to that section (after the page has drawn); any other page change starts at the top.
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return undefined
    }
    const t = setTimeout(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) el.scrollIntoView()
      else window.scrollTo(0, 0)
    }, 60)
    return () => clearTimeout(t)
  }, [pathname, hash])

  return (
    <>
      <a className="skip" href="#app">
        Skip to content
      </a>
      {/* shared <symbol> used by every decorative sprig */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <symbol id="sprig" viewBox="0 0 200 260">
            <g fill="currentColor">
              <path d="M100 258C98 190 104 120 120 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <ellipse cx="78" cy="205" rx="30" ry="12" transform="rotate(-38 78 205)" />
              <ellipse cx="126" cy="172" rx="30" ry="12" transform="rotate(34 126 172)" />
              <ellipse cx="80" cy="140" rx="28" ry="11" transform="rotate(-36 80 140)" />
              <ellipse cx="132" cy="106" rx="27" ry="11" transform="rotate(34 132 106)" />
              <ellipse cx="94" cy="76" rx="24" ry="10" transform="rotate(-34 94 76)" />
              <ellipse cx="136" cy="48" rx="20" ry="9" transform="rotate(30 136 48)" />
              <ellipse cx="121" cy="14" rx="12" ry="6" transform="rotate(-60 121 14)" />
            </g>
          </symbol>
        </defs>
      </svg>

      <Nav active={active} pathname={pathname} />
      <main id="app" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/series" element={<Series />} />
          <Route path="/series/:sid" element={<Series />} />
          <Route path="/series/:sid/:n" element={<Video />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/achievements/brands/:slug" element={<BrandPage />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/privacy" element={<Legal doc="privacy" />} />
          <Route path="/terms" element={<Legal doc="terms" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
