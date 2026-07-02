import { useEffect, useRef, useState } from 'react'
import { useStore } from '../lib/store'
import { profile } from '../data/profile'
import { getLenis } from '../lib/lenis'

const DURATION = 2200 // ms

/**
 * Cinematic intro. A mono counter ticks 1 → 100 while the scene warms up,
 * then hands off (the assembled artifact IS the hero artifact). Skippable,
 * and instant for reduced-motion users.
 */
export default function Preloader() {
  const ready = useStore((s) => s.ready)
  const setReady = useStore((s) => s.setReady)
  const setProgress = useStore((s) => s.setProgress)
  const reducedMotion = useStore((s) => s.reducedMotion)
  const [count, setCount] = useState(1)
  const bar = useRef<HTMLSpanElement>(null)
  const done = useRef(false)

  const finish = () => {
    if (done.current) return
    done.current = true
    setCount(100)
    setProgress(1)
    if (bar.current) bar.current.style.transform = 'scaleX(1)'
    // tiny beat before the curtain lifts
    window.setTimeout(() => setReady(true), reducedMotion ? 0 : 350)
  }

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    getLenis()?.stop()

    if (reducedMotion) {
      finish()
      return
    }

    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION)
      const eased = 1 - Math.pow(1 - t, 3)
      // clamp to 1..100 — never show 0 or negative
      const v = Math.min(100, Math.max(1, Math.round(eased * 100)))
      setCount(v)
      setProgress(eased)
      if (bar.current) bar.current.style.transform = `scaleX(${eased})`
      if (t < 1) raf = requestAnimationFrame(tick)
      else finish()
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion])

  useEffect(() => {
    if (!ready) return
    document.documentElement.style.overflow = ''
    getLenis()?.start()
  }, [ready])

  return (
    <div className={`preloader ${ready ? 'done' : ''}`} aria-hidden={ready}>
      <div className="preloader-inner">
        <div className="preloader-name">{profile.name}</div>
        <div className="preloader-count">{count}</div>
        <div className="preloader-bar">
          <span ref={bar} style={{ transform: 'scaleX(0)' }} />
        </div>
        {!reducedMotion && (
          <button className="preloader-skip" onClick={finish} data-cursor="hover">
            Skip intro
          </button>
        )}
      </div>
    </div>
  )
}
