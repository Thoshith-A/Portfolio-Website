import { useEffect } from 'react'
import { useStore } from './store'

const MOBILE_QUERY = '(max-width: 820px)'

/** Syncs a small-viewport flag into the store for quality scaling. */
export function useIsMobileSync() {
  const setIsMobile = useStore((s) => s.setIsMobile)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia(MOBILE_QUERY)
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [setIsMobile])
}
