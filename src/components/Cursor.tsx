import { useEffect, useRef } from 'react'
import { useStore } from '../lib/store'

/** Custom cursor: a precise dot + a lagging ring that snaps to interactives. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const reducedMotion = useStore((s) => s.reducedMotion)
  const isMobile = useStore((s) => s.isMobile)

  useEffect(() => {
    if (reducedMotion || isMobile) return
    const root = document.documentElement
    root.classList.add('custom-cursor')

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf = 0

    const center = '-50%, -50%'
    const move = (e: PointerEvent) => {
      mx = e.clientX
      my = e.clientY
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(${center})`
    }
    const over = (e: Event) => {
      const t = e.target as HTMLElement
      if (t.closest('a, button, [data-cursor]')) ring.current?.classList.add('is-hover')
    }
    const out = (e: Event) => {
      const t = e.target as HTMLElement
      if (t.closest('a, button, [data-cursor]')) ring.current?.classList.remove('is-hover')
    }
    const down = () => {
      ring.current?.classList.add('is-down')
      dot.current?.classList.add('is-down')
    }
    const up = () => {
      ring.current?.classList.remove('is-down')
      dot.current?.classList.remove('is-down')
    }

    const loop = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(${center})`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over)
    document.addEventListener('pointerout', out)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    raf = requestAnimationFrame(loop)

    return () => {
      root.classList.remove('custom-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.removeEventListener('pointerout', out)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      cancelAnimationFrame(raf)
    }
  }, [reducedMotion, isMobile])

  if (reducedMotion || isMobile) return null
  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden />
      <div ref={ring} className="cursor-ring" aria-hidden />
    </>
  )
}
