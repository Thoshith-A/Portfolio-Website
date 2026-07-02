import { useEffect, useRef } from 'react'
import Reveal from './Reveal'
import { certs, skills } from '../data/certs'
import { useStore } from '../lib/store'

interface Node {
  label: string
  ax: number
  ay: number
  x: number
  y: number
  ph: number
}

/**
 * Interactive "data constellation": skill nodes float, connect to nearby
 * neighbours with thin gold/electric edges, and highlight on hover. Drawn
 * procedurally on a canvas — no images.
 */
export default function Constellation() {
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const tip = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cv = canvas.current
    const st = stage.current
    const tt = tip.current
    if (!cv || !st || !tt) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const reduced = useStore.getState().reducedMotion
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const golden = Math.PI * (3 - Math.sqrt(5))
    const N = skills.length
    const nodes: Node[] = skills.map((label) => ({
      label,
      ax: 0,
      ay: 0,
      x: 0,
      y: 0,
      ph: Math.random() * Math.PI * 2,
    }))

    let w = 0
    let h = 0
    const mouse = { x: -9999, y: -9999 }

    const layout = () => {
      const rect = st.getBoundingClientRect()
      w = rect.width
      h = rect.height
      cv.width = w * dpr
      cv.height = h * dpr
      cv.style.width = `${w}px`
      cv.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const cx = w / 2
      const cy = h / 2
      const scale = (Math.min(w, h) / 2 / Math.sqrt(N)) * 0.92
      nodes.forEach((n, i) => {
        const r = Math.sqrt(i + 0.5) * scale
        const a = i * golden
        n.ax = cx + Math.cos(a) * r
        n.ay = cy + Math.sin(a) * r * 0.78
        if (n.x === 0 && n.y === 0) {
          n.x = n.ax
          n.y = n.ay
        }
      })
    }
    layout()

    const ro = new ResizeObserver(layout)
    ro.observe(st)

    const onMove = (e: PointerEvent) => {
      const rect = cv.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    cv.addEventListener('pointermove', onMove)
    cv.addEventListener('pointerleave', onLeave)

    let raf = 0
    let t = 0
    const frame = () => {
      t += 0.016
      ctx.clearRect(0, 0, w, h)
      const edge = Math.min(w, h) * 0.32

      nodes.forEach((n) => {
        if (!reduced) {
          const tx = n.ax + Math.cos(t * 0.5 + n.ph) * 16
          const ty = n.ay + Math.sin(t * 0.4 + n.ph) * 16
          n.x += (tx - n.x) * 0.05
          n.y += (ty - n.y) * 0.05
          const dx = n.x - mouse.x
          const dy = n.y - mouse.y
          const dd = Math.hypot(dx, dy) || 1
          if (dd < 100) {
            n.x += (dx / dd) * (100 - dd) * 0.05
            n.y += (dy / dd) * (100 - dd) * 0.05
          }
        } else {
          n.x = n.ax
          n.y = n.ay
        }
      })

      // nearest node to pointer
      let hoverIdx = -1
      let best = 26
      nodes.forEach((n, i) => {
        const d = Math.hypot(n.x - mouse.x, n.y - mouse.y)
        if (d < best) {
          best = d
          hoverIdx = i
        }
      })

      // edges — permanently gold + glowing (hovered links brightest)
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y)
          if (d > edge) continue
          const connected = hoverIdx === i || hoverIdx === j
          const base = 1 - d / edge
          // soft wide glow
          ctx.strokeStyle = `rgba(201,162,75,${base * (connected ? 0.45 : 0.22)})`
          ctx.lineWidth = connected ? 5 : 3
          ctx.beginPath()
          ctx.moveTo(nodes[i].x, nodes[i].y)
          ctx.lineTo(nodes[j].x, nodes[j].y)
          ctx.stroke()
          // bright core
          ctx.strokeStyle = `rgba(232,207,142,${base * (connected ? 1 : 0.7)})`
          ctx.lineWidth = connected ? 1.5 : 0.9
          ctx.beginPath()
          ctx.moveTo(nodes[i].x, nodes[i].y)
          ctx.lineTo(nodes[j].x, nodes[j].y)
          ctx.stroke()
        }
      }

      // nodes + labels — permanently gold + glowing
      ctx.shadowColor = 'rgba(201,162,75,0.95)'
      nodes.forEach((n, i) => {
        const active = i === hoverIdx
        ctx.beginPath()
        ctx.arc(n.x, n.y, active ? 6 : 4, 0, Math.PI * 2)
        ctx.fillStyle = active ? '#fbe6b4' : '#E8CF8E'
        ctx.shadowBlur = active ? 20 : 12
        ctx.fill()
      })
      ctx.shadowBlur = 0

      nodes.forEach((n, i) => {
        const active = i === hoverIdx
        ctx.font = `${active ? 600 : 400} 11px "JetBrains Mono", monospace`
        ctx.fillStyle = active ? 'rgba(244,227,180,0.98)' : 'rgba(222,202,152,0.72)'
        ctx.textAlign = 'center'
        ctx.fillText(n.label, n.x, n.y - 12)
      })

      // tooltip (imperative — no React state churn)
      if (hoverIdx >= 0) {
        tt.style.opacity = '1'
        tt.style.left = `${nodes[hoverIdx].x}px`
        tt.style.top = `${nodes[hoverIdx].y}px`
        tt.textContent = nodes[hoverIdx].label
      } else {
        tt.style.opacity = '0'
      }

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      cv.removeEventListener('pointermove', onMove)
      cv.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section id="credentials" className="section" aria-label="Credentials and certifications">
      <div className="container">
        <Reveal>
          <p className="section-index">06 — Credentials</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 5vw, 3.4rem)', marginBottom: '2rem' }}>
            A constellation of skills.
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div ref={stage} className="constellation-stage" role="img" aria-label="Interactive map of core skills">
            <canvas ref={canvas} />
            <div ref={tip} className="node-tooltip label-mono" style={{ opacity: 0, color: 'var(--ink)' }} />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="cert-list">
            {certs.map((c, i) => (
              <div className="cert-row" key={i}>
                <span className="label-mono" style={{ color: 'var(--accent)' }}>
                  {c.issuer} · {c.date}
                </span>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem' }}>{c.title}</span>
                {c.note && <span style={{ color: 'var(--ink-dim)', fontSize: '0.85rem' }}>{c.note}</span>}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
