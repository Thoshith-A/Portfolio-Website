import { useState } from 'react'
import Reveal from './Reveal'
import { experience } from '../data/experience'

/**
 * Company logo for a role. Shows the image from /public/logos when present;
 * until then, a clean serif wordmark stands in so nothing looks broken.
 */
function RoleLogo({
  logo,
  company,
  plate,
  tile,
}: {
  logo?: string
  company: string
  plate?: boolean
  tile?: boolean
}) {
  const [ok, setOk] = useState(Boolean(logo))

  if (!logo || !ok) {
    return (
      <div className="role-logo">
        <span className="role-logo-wordmark">{company}</span>
      </div>
    )
  }

  const img = (
    <img
      className={`role-logo-img${tile ? ' is-tile' : ''}`}
      src={logo}
      alt={`${company} logo`}
      onError={() => setOk(false)}
      loading="eager"
      decoding="async"
    />
  )

  return (
    <div className="role-logo">
      {plate ? <span className="role-logo-plate">{img}</span> : img}
    </div>
  )
}

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="section" aria-label="Experience">
      <div className="container">
        <Reveal>
          <p className="section-index">04 — Experience</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 5vw, 3.4rem)', marginBottom: '1.5rem' }}>
            A trajectory of building.
          </h2>
        </Reveal>

        <div role="list">
          {experience.map((role) => (
            <Reveal key={role.index}>
              <article id={role.id} className="role" role="listitem">
                <div className="role-meta">
                  <RoleLogo logo={role.logo} company={role.company} plate={role.logoPlate} tile={role.logoTile} />
                  <div className="role-index">{role.index}</div>
                  <div style={{ marginTop: '0.6rem' }}>{role.dates}</div>
                  {role.location && (
                    <div className="chip" style={{ marginTop: '0.9rem' }}>
                      ↳ {role.location}
                      {role.mode ? ` · ${role.mode}` : ''}
                    </div>
                  )}
                  {!role.location && role.mode && (
                    <div className="chip" style={{ marginTop: '0.9rem' }}>
                      ↳ {role.mode}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="role-title">{role.title}</h3>
                  <div className="role-company">{role.company}</div>
                  <p className="role-impact">{role.impact}</p>
                  {role.tags && (
                    <div className="role-tags">
                      {role.tags.map((t) => (
                        <span className="chip" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
