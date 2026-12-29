import BrandIcon from './BrandIcon.jsx'
import { WHATSAPP_URL, WHATSAPP_NUMBER } from '../data/content.js'

// Small floating WhatsApp button, bottom left (the chat assistant sits bottom right).
export default function WhatsAppFab() {
  return (
    <a
      className="wa-fab"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp ${WHATSAPP_NUMBER}`}
    >
      <BrandIcon name="whatsapp" />
    </a>
  )
}
