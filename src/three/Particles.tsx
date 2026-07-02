import { Sparkles } from '@react-three/drei'
import { useStore } from '../lib/store'

/** Ambient "dust in the studio light" — drifting instanced particles. */
export default function Particles() {
  const isMobile = useStore((s) => s.isMobile)
  const reducedMotion = useStore((s) => s.reducedMotion)

  return (
    <group>
      <Sparkles
        count={isMobile ? 40 : 130}
        scale={[12, 7, 7]}
        size={isMobile ? 1.6 : 2.4}
        speed={reducedMotion ? 0 : 0.3}
        opacity={0.6}
        color="#e9dcb8"
        noise={1.5}
      />
      <Sparkles
        count={isMobile ? 20 : 60}
        scale={[9, 5, 6]}
        size={1.2}
        speed={reducedMotion ? 0 : 0.18}
        opacity={0.4}
        color="#8a93d6"
      />
    </group>
  )
}
