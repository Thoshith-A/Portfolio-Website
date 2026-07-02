import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useStore } from './store'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null
export const getLenis = () => lenis

/**
 * Inertia smooth-scroll (Lenis), synced to GSAP ScrollTrigger and the global
 * store. The page should feel weighty and silky. Falls back to native scroll
 * when the user prefers reduced motion.
 */
export function useSmoothScroll() {
  const reducedMotion = useStore((s) => s.reducedMotion)
  const setScroll = useStore((s) => s.setScroll)

  useEffect(() => {
    // Reduced motion: native scroll, no smoothing, just keep store in sync.
    if (reducedMotion) {
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setScroll(max > 0 ? window.scrollY / max : 0)
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      onScroll()
      return () => window.removeEventListener('scroll', onScroll)
    }

    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    })

    lenis.on('scroll', (e: { scroll: number; limit: number }) => {
      ScrollTrigger.update()
      const max = e.limit || 1
      setScroll(max > 0 ? e.scroll / max : 0)
    })

    const raf = (time: number) => lenis?.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // Keep ScrollTrigger measurements correct as content/fonts settle.
    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(raf)
      lenis?.destroy()
      lenis = null
    }
  }, [reducedMotion, setScroll])
}
