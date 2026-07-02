import { useEffect, useRef } from 'react'
import { useStore } from '../lib/store'
import { getLenis } from '../lib/lenis'
import { profile } from '../data/profile'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const rail = useRef<HTMLDivElement>(null)

  // drive the progress rail without re-rendering on every scroll frame
  useEffect(() => {
    const unsub = useStore.subscribe((s) => {
      if (rail.current) rail.current.style.transform = `scaleX(${s.scroll})`
    })
    return unsub
  }, [])

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(el, { offset: 0 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <div ref={rail} className="scroll-rail" style={{ width: '100%', transform: 'scaleX(0)' }} aria-hidden />
      <nav className="nav" aria-label="Primary">
        <a className="nav-mark" href="#top" onClick={(e) => go(e, 'top')} data-cursor="hover">
          {profile.name}
        </a>
        <div className="nav-links">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)} data-cursor="hover">
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  )
}
