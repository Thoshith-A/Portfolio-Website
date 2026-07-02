import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import { stats, type Stat } from '../data/stats'
import { useStore } from '../lib/store'

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null)
  const [val, setVal] = useState(0)
  const reducedMotion = useStore((s) => s.reducedMotion)
  const decimals = stat.decimals ?? 0

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reducedMotion) {
      setVal(stat.value)
      return
    }
    let raf = 0
    let started = false
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true
          const start = performance.now()
          const dur = 1600
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / dur)
            const eased = 1 - Math.pow(1 - t, 3)
            setVal(stat.value * eased)
            if (t < 1) raf = requestAnimationFrame(tick)
            else {
              setVal(stat.value)
              el.classList.add('landed')
            }
          }
          raf = requestAnimationFrame(tick)
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [stat.value, reducedMotion])

  const display = val.toFixed(decimals)

  return (
    <div ref={ref} className="stat-cell">
      <div
        className="stat-num"
        style={{ transition: 'text-shadow .4s ease' }}
      >
        {stat.prefix ?? ''}
        {display}
        {stat.suffix ?? ''}
      </div>
      <p className="stat-label">{stat.label}</p>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="section" aria-label="By the numbers">
      <div className="container">
        <Reveal>
          <p className="section-index">03 — By the Numbers</p>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="stat-grid">
            {stats.map((s, i) => (
              <Counter key={i} stat={s} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
