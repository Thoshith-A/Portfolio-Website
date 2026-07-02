import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  AdaptiveDpr,
  AdaptiveEvents,
  ContactShadows,
  PerformanceMonitor,
  Preload,
} from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../lib/store'
import { clamp, damp } from '../lib/math'
import StudioEnvironment from './StudioEnvironment'
import Artifact from './Artifact'
import Floor from './Floor'
import Particles from './Particles'
import PostFX from './PostFX'

/* ---- camera keyframes along global scroll (0..1) ---- */
const CAM_AT = [0.0, 0.16, 0.3, 0.46, 0.6, 0.68, 0.8, 0.9, 1.0]
const CAM_POS: [number, number, number][] = [
  [0.0, 0.0, 6.0],
  [-1.4, 0.5, 5.3],
  [1.5, -0.3, 5.4],
  [-1.9, 0.3, 4.9],
  [2.0, 0.5, 4.5],
  [1.2, -0.4, 4.2],
  [0.0, 1.1, 5.6],
  [-1.1, -0.5, 5.0],
  [0.0, 0.0, 6.4],
]

function CameraRig() {
  const { camera } = useThree()
  const desired = useRef(new THREE.Vector3(0, 0, 6))
  const lookTarget = useRef(new THREE.Vector3(0.5, 0, 0))

  useFrame((_, dt) => {
    const { scroll, pointer, reducedMotion } = useStore.getState()
    const d = Math.min(dt, 1 / 30)

    if (reducedMotion) {
      camera.position.set(0, 0, 6)
      camera.lookAt(0.45, 0, 0)
      return
    }

    // piecewise-linear sample of the camera path
    const s = clamp(scroll)
    let i = 0
    while (i < CAM_AT.length - 1 && s > CAM_AT[i + 1]) i++
    const a = CAM_AT[i]
    const b = CAM_AT[Math.min(i + 1, CAM_AT.length - 1)]
    const t = b === a ? 0 : clamp((s - a) / (b - a))
    const pa = CAM_POS[i]
    const pb = CAM_POS[Math.min(i + 1, CAM_POS.length - 1)]
    desired.current.set(
      THREE.MathUtils.lerp(pa[0], pb[0], t) + pointer.x * 0.45,
      THREE.MathUtils.lerp(pa[1], pb[1], t) + pointer.y * 0.28,
      THREE.MathUtils.lerp(pa[2], pb[2], t),
    )

    camera.position.x = damp(camera.position.x, desired.current.x, 2.4, d)
    camera.position.y = damp(camera.position.y, desired.current.y, 2.4, d)
    camera.position.z = damp(camera.position.z, desired.current.z, 2.4, d)
    camera.lookAt(lookTarget.current)
  })

  return null
}

export default function Scene() {
  const setLowPerf = useStore((s) => s.setLowPerf)
  const isMobile = useStore((s) => s.isMobile)

  return (
    <Canvas
      className="webgl-canvas"
      dpr={[1, isMobile ? 1.5 : 2]}
      shadows
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
      camera={{ position: [0, 0, 6], fov: 35, near: 0.1, far: 100 }}
      onCreated={({ gl }) => {
        THREE.ColorManagement.enabled = true
        gl.outputColorSpace = THREE.SRGBColorSpace
      }}
    >
      <PerformanceMonitor
        onDecline={() => setLowPerf(true)}
        onIncline={() => setLowPerf(false)}
      />
      <AdaptiveDpr pixelated={false} />
      <AdaptiveEvents />

      <Suspense fallback={null}>
        <CameraRig />
        <StudioEnvironment resolution={isMobile ? 256 : 512} />
        <Artifact />
        <Floor />
        <ContactShadows
          position={[0, -1.48, 0]}
          opacity={0.45}
          scale={14}
          blur={2.6}
          far={4}
          color="#000000"
        />
        <Particles />
        <PostFX />
        <Preload all />
      </Suspense>
    </Canvas>
  )
}
