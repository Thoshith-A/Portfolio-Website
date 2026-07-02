import { ElementType, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useStore } from '../lib/store'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  /** each entry becomes its own line-masked row */
  lines: string[]
  as?: ElementType
  className?: string
  wordClassName?: string
  delay?: number
  stagger?: number
  start?: string
}

/**
 * Line-mask split-text reveal: words rise into view with a blur-clear.
 * Reduced motion → text simply renders, no animation.
 */
export default function SplitText({
  lines,
  as = 'div',
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.05,
  start = 'top 85%',
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const reducedMotion = useStore((s) => s.reducedMotion)

  useLayoutEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const words = el.querySelectorAll<HTMLElement>('[data-word]')
    // reduced motion: guarantee the words are fully visible (no reveal)
    if (reducedMotion) {
      gsap.set(words, { clearProps: 'all', opacity: 1, yPercent: 0, filter: 'none' })
      return
    }
    const ctx = gsap.context(() => {
      // immediateRender:false → words stay fully visible until the tween
      // actually starts, so a crawler render snapshot never captures a
      // hidden h1 (hidden text is devalued by search engines).
      gsap.fromTo(
        words,
        { yPercent: 120, opacity: 0, filter: 'blur(8px)' },
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.1,
          ease: 'expo.out',
          stagger,
          delay,
          immediateRender: false,
          scrollTrigger: { trigger: el, start, once: true },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [reducedMotion, stagger, delay, start])

  const Tag = as as ElementType
  return (
    <Tag ref={ref as never} className={className}>
      {lines.map((line, li) => (
        <span className="split-line" key={li}>
          {line.split(' ').map((w, wi) => (
            <span
              data-word
              key={wi}
              className={wordClassName}
              style={{ display: 'inline-block', willChange: 'transform, opacity, filter' }}
            >
              {w}
              {' '}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
