import { ReactNode, useRef } from 'react'
import { useStore } from '../lib/store'

interface Props {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'solid' | 'ghost'
  className?: string
  ariaLabel?: string
  download?: boolean
  external?: boolean
}

/**
 * A button/link that magnetically pulls toward the cursor on hover.
 * Disabled for reduced-motion and touch.
 */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'ghost',
  className = '',
  ariaLabel,
  external,
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const reducedMotion = useStore((s) => s.reducedMotion)
  const isMobile = useStore((s) => s.isMobile)

  const onMove = (e: React.MouseEvent) => {
    if (reducedMotion || isMobile || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = e.clientX - (r.left + r.width / 2)
    const y = e.clientY - (r.top + r.height / 2)
    ref.current.style.transform = `translate(${x * 0.3}px, ${y * 0.45}px)`
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0,0)'
  }

  const cls = `btn ${variant === 'solid' ? 'btn-solid' : 'btn-ghost'} ${className}`

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={cls}
        aria-label={ariaLabel}
        data-cursor="hover"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      className={cls}
      aria-label={ariaLabel}
      data-cursor="hover"
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </button>
  )
}
