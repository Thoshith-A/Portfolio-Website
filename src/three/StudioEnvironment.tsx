import { Environment, Lightformer } from '@react-three/drei'

/**
 * Procedural "HDRI" built entirely from light cards — no .hdr file.
 * Tuned warm + gold so the artifact reads as luminous liquid gold rather
 * than dark glass: a strong warm key, a soft champagne fill, a bright rim
 * for edge separation, and gold ring catch-lights.
 */
export default function StudioEnvironment({ resolution = 512 }: { resolution?: number }) {
  return (
    <Environment resolution={resolution} frames={1}>
      {/* warm backdrop so reflections aren't pure black */}
      <color attach="background" args={['#15110a']} />
      <Lightformer form="rect" intensity={0.6} color="#2a2113" position={[0, 0, -8]} scale={[20, 20, 1]} />

      {/* warm gold key — up and to one side */}
      <Lightformer form="rect" intensity={6} color="#ffdfa0" position={[4, 4, 4]} scale={[9, 9, 1]} target={[0, 0, 0]} />
      {/* champagne fill — opposite side */}
      <Lightformer form="rect" intensity={3} color="#fff0d6" position={[-5, 1, -2]} scale={[7, 9, 1]} target={[0, 0, 0]} />
      {/* bright rim / separation — behind */}
      <Lightformer form="rect" intensity={7} color="#fff7e8" position={[0, 2, -6]} scale={[11, 4, 1]} target={[0, 0, 0]} />
      {/* overhead soft top light */}
      <Lightformer
        form="rect"
        intensity={3}
        color="#ffe9c2"
        position={[0, 6, 1]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[7, 7, 1]}
        target={[0, 0, 0]}
      />

      {/* gold ring catch-lights — circular reflections in the glass */}
      <Lightformer form="ring" intensity={4} color="#E8CF8E" position={[2, -1, 3]} scale={2.4} target={[0, 0, 0]} />
      <Lightformer form="ring" intensity={3} color="#C9A24B" position={[-3, 2, 2]} scale={1.8} target={[0, 0, 0]} />
    </Environment>
  )
}
