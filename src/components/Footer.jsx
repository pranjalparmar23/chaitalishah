import { Link } from 'react-router-dom'
import Socials from './Socials.jsx'
import { site, BOOK_URL, CONTACT_EMAIL, WHATSAPP_URL, WHATSAPP_NUMBER, legalLinks } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fg">
          <div>
            <div className="fbrand">{site.name}</div>
            <p>
              {site.brand}. {site.bt}.
            </p>
            <Socials />
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              {site.nav.map(([name, key]) => (
                <li key={key}>
                  <Link to={key === 'home' ? '/' : `/${key}`}>{name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Start here</h4>
            <ul>
              <li>
                <a href={BOOK_URL} target="_blank" rel="noopener noreferrer">
                  Free clarity call
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`}>Email Chaittali</a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  WhatsApp {WHATSAPP_NUMBER}
                </a>
              </li>
              <li>
                <Link to="/">The 7 pillars</Link>
              </li>
              <li>
                <Link to="/series">Watch the series</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              {legalLinks.map(([label, url]) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="fb2">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>{site.brand}</span>
        </div>
      </div>
    </footer>
  )
}
