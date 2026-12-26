import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Chatbot from './components/Chatbot.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Series from './pages/Series.jsx'
import Episode from './pages/Episode.jsx'
import Achievements from './pages/Achievements.jsx'
import Reviews from './pages/Reviews.jsx'

const BASE_TITLE = 'Chaitali Shah · Founder of the Right Brain Ritual Method'
const TITLES = {
  about: 'About · ',
  series: 'Series · ',
  episode: 'Series · ',
  achievements: 'Achievements · ',
  reviews: 'Reviews · ',
}

function sectionOf(pathname) {
  const seg = pathname.split('/')[1] || 'home'
  return seg
}

export default function App() {
  const { pathname } = useLocation()
  const section = sectionOf(pathname)
  const active = section === 'episode' ? 'series' : section

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = (TITLES[section] || '') + BASE_TITLE
  }, [pathname, section])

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
          <Route path="/episode/:n" element={<Episode />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
