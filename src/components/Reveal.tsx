import { ReactNode, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useStore } from '../lib/store'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  children: ReactNode
  className?: string
  y?: number
  delay?: number
  start?: string
}

/** Fade + rise a whole block as it enters the viewport. */
export default function Reveal({ children, className = '', y = 40, delay = 0, start = 'top 85%' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useStore((s) => s.reducedMotion)

  useLayoutEffect(() => {
    if (reducedMotion || !ref.current) return
    const el = ref.current
    const ctx = gsap.context(() => {
      gsap.from(el, {
        y,
        opacity: 0,
        filter: 'blur(10px)',
        duration: 1.1,
        ease: 'expo.out',
        delay,
        scrollTrigger: { trigger: el, start, once: true },
      })
    }, el)
    return () => ctx.revert()
  }, [reducedMotion, y, delay, start])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
