import { useEffect } from 'react'
import { useReducedMotionSync } from './lib/useReducedMotion'
import { useIsMobileSync } from './lib/useIsMobile'
import { useSmoothScroll } from './lib/lenis'
import { useStore } from './lib/store'

import Scene from './three/Scene'
import Cursor from './components/Cursor'
import Preloader from './components/Preloader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Marquee from './components/Marquee'
import Stats from './components/Stats'
import ExperienceTimeline from './components/ExperienceTimeline'
import Work from './components/Work'
import Constellation from './components/Constellation'
import Honors from './components/Honors'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

const MARQUEE = [
  'Product Engineering',
  'AI · Agritech',
  'Payments Infrastructure',
  'Healthcare Systems',
  'Java 17 · Spring Boot',
  'Machine Learning',
  'B2B Platforms',
  'Generative AI',
]

export default function App() {
  useReducedMotionSync()
  useIsMobileSync()
  useSmoothScroll()
  const setPointer = useStore((s) => s.setPointer)

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      setPointer((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [setPointer])

  return (
    <>
      <a href="#content" className="skip-link">
        Skip to content
      </a>

      {/* procedural ambient backdrop */}
      <div className="aurora-stage" aria-hidden>
        <div className="aurora-blob b1 animate-aurora" />
        <div className="aurora-blob b2 animate-aurora" />
        <div className="aurora-blob b3" />
      </div>

      {/* the cinematic 3D stage (fixed, behind content) — ambient gold glow */}
      <div className="webgl-wrap" aria-hidden>
        <Scene />
      </div>
      <div className="stage-scrim" aria-hidden />

      <Cursor />
      <Preloader />
      <Nav />

      <main id="content" className="shell">
        <Hero />
        <Manifesto />
        <Marquee items={MARQUEE} />
        <Stats />
        <ExperienceTimeline />
        <Work />
        <Constellation />
        <Honors />
        <Gallery />
        <Contact />
      </main>

      <Footer />

      {/* filmic overlays */}
      <div className="grain" aria-hidden />
      <div className="page-vignette" aria-hidden />
    </>
  )
}
