import Sprig from './Sprig.jsx'
import Btn from './Btn.jsx'
import { WHATSAPP_URL, WHATSAPP_NUMBER } from '../data/content.js'

export default function CtaBand() {
  return (
    <section className="sec cta-sec">
      <div className="wrap">
        <div className="ctaband">
          <Sprig style={{ left: -30, bottom: -40, width: 220 }} />
          <h2 className="t-display">Not sure where to start with your child?</h2>
          <p className="t-lg">
            Book a free 30-minute clarity call and leave with a simple plan that fits your child’s age.
          </p>
          <div className="cta">
            <Btn kind="w">Book a Free Clarity Call</Btn>
            <Btn kind="gw" href="https://www.instagram.com/chaittali_shahh">
              Follow on Instagram
            </Btn>
            <Btn kind="gw" href={WHATSAPP_URL}>
              WhatsApp {WHATSAPP_NUMBER}
            </Btn>
          </div>
        </div>
      </div>
    </section>
  )
}
