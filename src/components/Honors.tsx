import Reveal from './Reveal'
import { honors, leadership } from '../data/honors'

export default function Honors() {
  return (
    <section id="honors" className="section" aria-label="Honors and distinctions">
      <div className="container">
        <Reveal>
          <p className="section-index">07 — Honors &amp; Distinctions</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 5vw, 3.4rem)', marginBottom: '2rem' }}>
            The trophy room.
          </h2>
        </Reveal>

        <div className="honor-grid">
          {honors.map((h, i) => (
            <Reveal key={i} delay={(i % 2) * 0.08}>
              <article className="honor-card">
                <div className="honor-medal" aria-hidden>
                  {h.medal}
                </div>
                <h3 className="honor-title">{h.title}</h3>
                <p className="honor-detail">{h.detail}</p>
                <p className="honor-date">{h.date}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.05}>
          <div style={{ marginTop: '3rem' }}>
            <p className="label-mono" style={{ marginBottom: '1.4rem' }}>
              Leadership
            </p>
            <div className="leadership-list">
              {leadership.map((l) => (
                <div className="leadership-item" key={l.org}>
                  {l.logo && (
                    <img
                      className="leadership-logo"
                      src={l.logo}
                      alt={`${l.org} logo`}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <div>
                    <div className="leadership-role">{l.role}</div>
                    <div className="leadership-org">
                      {l.org} · {l.dates}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
