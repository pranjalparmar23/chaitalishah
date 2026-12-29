import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'

// Clean addresses (/about) instead of #/about. The site is built with a real HTML file for each address, so
// refreshing or sharing a deep link works on GitHub Pages. Links shared in the old style (#/about) still work:
// they are turned into the clean address before the app starts.
const base = import.meta.env.BASE_URL.replace(/\/$/, '')
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', base + window.location.hash.slice(1))
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={base || undefined}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
