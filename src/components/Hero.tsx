import SplitText from './SplitText'
import Reveal from './Reveal'
import MagneticButton from './MagneticButton'
import ProfilePhoto from './ProfilePhoto'
import { profile } from '../data/profile'
import { getLenis } from '../lib/lenis'

function scrollToId(id: string, offset = 0) {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = getLenis()
  if (lenis) lenis.scrollTo(el, { offset })
  else el.scrollIntoView({ behavior: 'smooth' })
}

// only true work experience — IIT Ropar / SAP live in their own sections.
// each links to its entry in the experience timeline.
const CRED = [
  { label: 'HealthEdge', id: 'exp-healthedge' },
  { label: 'PayU', id: 'exp-payu' },
  { label: 'AWS', id: 'exp-aws' },
]

export default function Hero() {
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="hero-grid">
        <div className="hero-left">
          <Reveal y={20}>
            <p className="eyebrow">{profile.eyebrow}</p>
          </Reveal>

          <SplitText lines={['A Thoshith']} as="h1" className="hero-name" stagger={0.08} />

          <Reveal y={24} delay={0.15}>
            <p className="hero-role">
              <span className="gold">{profile.role}</span> — {profile.company}
            </p>

            <div className="hero-rule" />

            <p className="hero-statement">{profile.positioning}</p>

            <div className="cred-strip">
              <p className="eyebrow">Experience across</p>
              <div className="cred-names">
                {CRED.map((c, i) => (
                  <span key={c.id} className="cred-item">
                    <button
                      type="button"
                      className="cred-link"
                      data-cursor="hover"
                      onClick={() => scrollToId(c.id, -110)}
                      aria-label={`Jump to ${c.label} experience`}
                    >
                      {c.label}
                    </button>
                    {i < CRED.length - 1 && <span className="sep" aria-hidden>&nbsp;&nbsp;·</span>}
                  </span>
                ))}
              </div>
            </div>

            <div className="hero-actions">
              <MagneticButton variant="solid" onClick={() => scrollToId('work')} ariaLabel="View the work">
                View the Work <span className="arrow">→</span>
              </MagneticButton>
              <MagneticButton variant="ghost" onClick={() => scrollToId('contact')} ariaLabel="Get in touch">
                Get in touch
              </MagneticButton>
            </div>
          </Reveal>
        </div>

        <div className="hero-right">
          <Reveal y={28} delay={0.1}>
            <ProfilePhoto />
          </Reveal>
        </div>
      </div>

      <div className="scroll-hint" aria-hidden>
        <span>Scroll</span>
        <span className="line" />
      </div>
    </section>
  )
}
