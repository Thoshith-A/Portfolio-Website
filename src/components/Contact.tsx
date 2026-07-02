import SplitText from './SplitText'
import Reveal from './Reveal'
import MagneticButton from './MagneticButton'
import { profile } from '../data/profile'

const phoneIsReal = !!profile.phone && !profile.phone.includes('X')

export default function Contact() {
  return (
    <section id="contact" className="section" aria-label="Contact" style={{ minHeight: '100svh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <Reveal>
          <p className="section-index">09 — Contact</p>
        </Reveal>

        <SplitText lines={["Let's build", 'something', 'exceptional.']} as="h2" className="contact-cta" stagger={0.07} />

        <Reveal delay={0.1}>
          <div className="contact-actions">
            <MagneticButton
              variant="solid"
              href={`mailto:${profile.email}`}
              ariaLabel={`Email ${profile.name}`}
            >
              Email <span className="arrow">→</span>
            </MagneticButton>
            <MagneticButton variant="ghost" href={profile.linkedin} external ariaLabel="LinkedIn profile">
              LinkedIn ↗
            </MagneticButton>
            {phoneIsReal && (
              <MagneticButton variant="ghost" href={`tel:${profile.phone.replace(/\s/g, '')}`} ariaLabel="Call">
                {profile.phone}
              </MagneticButton>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="label-mono" style={{ marginTop: '2.4rem' }}>
            {profile.name} · {profile.email} · {profile.locationShort}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
