import { useEffect } from 'react'
import { useStore } from './store'

/**
 * Syncs the OS "prefers-reduced-motion" setting into the global store.
 * When on: camera flights, big morphs, and auto-rotation are disabled,
 * and reveals become instant — the whole site stays experienceable.
 */
export function useReducedMotionSync() {
  const setReducedMotion = useStore((s) => s.setReducedMotion)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [setReducedMotion])
}
