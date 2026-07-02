import { MeshReflectorMaterial } from '@react-three/drei'
import { useStore } from '../lib/store'

/**
 * Polished studio floor. The blurred, low-strength reflection + contact
 * darkening is the single touch that sells the "product render" feel —
 * the artifact sits on a real surface instead of floating in void.
 */
export default function Floor() {
  const isMobile = useStore((s) => s.isMobile)

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
      <planeGeometry args={[60, 60]} />
      <MeshReflectorMaterial
        resolution={isMobile ? 256 : 1024}
        mixBlur={1}
        mixStrength={isMobile ? 18 : 32}
        blur={isMobile ? [200, 60] : [420, 120]}
        roughness={1}
        depthScale={1.1}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#0a0b0e"
        metalness={0.7}
        mirror={isMobile ? 0.2 : 0.4}
      />
    </mesh>
  )
}
