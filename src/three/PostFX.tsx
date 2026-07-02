import { EffectComposer, Bloom, DepthOfField, Vignette, Noise } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { useStore } from '../lib/store'

/**
 * Cinematic grade. Only highlights/speculars bloom; DoF keeps focus on the
 * artifact; a gentle vignette frames the subject; low film grain adds texture.
 * Heavy passes (DoF) drop on mobile / reduced-motion for performance.
 */
export default function PostFX() {
  const isMobile = useStore((s) => s.isMobile)
  const reducedMotion = useStore((s) => s.reducedMotion)
  const lowPerf = useStore((s) => s.lowPerf)
  const heavy = !isMobile && !reducedMotion && !lowPerf

  return (
    <EffectComposer multisampling={isMobile ? 0 : 4} enableNormalPass={false}>
      <Bloom
        luminanceThreshold={0.68}
        luminanceSmoothing={0.4}
        intensity={heavy ? 0.8 : 0.6}
        mipmapBlur
      />
      {heavy ? <DepthOfField focusDistance={0.012} focalLength={0.04} bokehScale={2.2} /> : <></>}
      <Vignette eskil={false} offset={0.28} darkness={0.82} />
      <Noise premultiply blendFunction={BlendFunction.SCREEN} opacity={0.035} />
    </EffectComposer>
  )
}
