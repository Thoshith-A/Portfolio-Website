import { useEffect, useState } from 'react'
import Reveal from './Reveal'
import { gallery, type GalleryItem } from '../data/gallery'

/**
 * Achievement gallery — an editorial masonry wall of photos with a
 * click-to-zoom lightbox. Photos live in public/gallery/ and are listed in
 * src/data/gallery.ts. Missing files degrade to a tasteful placeholder rather
 * than a broken image.
 */
export default function Gallery() {
  const [active, setActive] = useState<number | null>(null)

  // Esc closes the lightbox.
  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section id="gallery" className="section" aria-label="Gallery">
      <div className="container">
        <Reveal>
          <p className="section-index">08 — Gallery</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 5vw, 3.4rem)', marginBottom: '2rem' }}>
            Moments worth keeping.
          </h2>
        </Reveal>

        <div className="gallery-grid">
          {gallery.map((item, i) => (
            <Reveal key={item.src} delay={(i % 3) * 0.06}>
              <GalleryTile item={item} index={i} onOpen={() => setActive(i)} />
            </Reveal>
          ))}
        </div>
      </div>

      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={() => setActive(null)}>
          <button className="lightbox-close" aria-label="Close" onClick={() => setActive(null)}>
            ×
          </button>
          <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <img src={gallery[active].src} alt={gallery[active].alt ?? 'Gallery photo'} decoding="async" />
          </figure>
        </div>
      )}
    </section>
  )
}

function GalleryTile({ item, index, onOpen }: { item: GalleryItem; index: number; onOpen: () => void }) {
  const [ok, setOk] = useState(true)

  return (
    <figure
      className="gallery-item"
      data-cursor="hover"
      onClick={() => ok && onOpen()}
      role={ok ? 'button' : undefined}
      tabIndex={ok ? 0 : undefined}
      onKeyDown={(e) => {
        if (ok && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onOpen()
        }
      }}
    >
      {ok ? (
        <img
          className="gallery-img"
          src={item.src}
          alt={item.alt ?? `Gallery photo ${index + 1}`}
          loading="lazy"
          decoding="async"
          width={item.width}
          height={item.height}
          onError={() => setOk(false)}
        />
      ) : (
        <div className="gallery-fallback" aria-hidden>
          <span className="gallery-fallback-medal">🏆</span>
        </div>
      )}
    </figure>
  )
}
