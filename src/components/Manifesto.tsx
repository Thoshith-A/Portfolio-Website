import Reveal from './Reveal'

/**
 * About / profile chapter — set like a magazine founder feature:
 * a meta sidebar, a drop-capped serif lead foregrounding the founder role
 * and the HealthEdge · PayU · AWS experience, then a refined body line.
 */
export default function Manifesto() {
  return (
    <section id="about" className="section" aria-label="About">
      <div className="container manifesto-grid">
        <aside className="manifesto-aside">
          <Reveal>
            <p className="section-index">02 — Profile</p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="manifesto-meta">
              B.Tech CSE (Core)
              <br />
              SRM Institute of Science
              <br />
              &amp; Technology
              <br />
              <span className="manifesto-meta-dim">2023 – 2027 · India</span>
            </p>
          </Reveal>
        </aside>

        <div className="manifesto-main">
          <Reveal delay={0.05}>
            <p className="manifesto-lead">
              <span className="dropcap">T</span>hoshith A is a final-year Computer Science engineer at SRM Institute
              of Science and Technology — <span className="hl">Founder &amp; Head of Technology of AgroScope Global</span>,
              with experience across <span className="hl">HealthEdge, PayU and AWS</span>.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="manifesto-body">
              Ranked <strong>Top 1%</strong> in India in Programming (Java) and <strong>Top 2%</strong> in Machine
              Learning. I build end-to-end products and the systems behind them — and I ship, win, and lead while doing
              it.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
