import { create } from 'zustand'

interface AppState {
  /** preloader progress 0..1 */
  progress: number
  /** whether assets are ready + intro finished */
  ready: boolean
  /** global scroll progress 0..1 (set by Lenis) */
  scroll: number
  /** index of the active "chapter" — drives the artifact morph */
  chapter: number
  /** user prefers reduced motion */
  reducedMotion: boolean
  /** small viewport */
  isMobile: boolean
  /** GPU is struggling — drop heavy effects */
  lowPerf: boolean
  /** normalized pointer (-1..1) for camera/material parallax */
  pointer: { x: number; y: number }

  setProgress: (p: number) => void
  setReady: (r: boolean) => void
  setScroll: (s: number) => void
  setChapter: (c: number) => void
  setReducedMotion: (r: boolean) => void
  setIsMobile: (m: boolean) => void
  setLowPerf: (l: boolean) => void
  setPointer: (x: number, y: number) => void
}

export const useStore = create<AppState>((set) => ({
  progress: 0,
  ready: false,
  scroll: 0,
  chapter: 0,
  reducedMotion: false,
  isMobile: false,
  lowPerf: false,
  pointer: { x: 0, y: 0 },

  setProgress: (p) => set({ progress: p }),
  setReady: (r) => set({ ready: r }),
  setScroll: (s) => set({ scroll: s }),
  setChapter: (c) => set((st) => (st.chapter === c ? st : { chapter: c })),
  setReducedMotion: (r) => set({ reducedMotion: r }),
  setIsMobile: (m) => set({ isMobile: m }),
  setLowPerf: (l) => set((st) => (st.lowPerf === l ? st : { lowPerf: l })),
  setPointer: (x, y) => set({ pointer: { x, y } }),
}))
