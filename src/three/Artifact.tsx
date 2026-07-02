import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../lib/store'
import { clamp, damp } from '../lib/math'

type DistortMat = THREE.MeshPhysicalMaterial & { distort: number; speed: number }

/** Per-chapter morph keyframes keyed to global scroll (0..1). */
const KEY_AT = [0.0, 0.16, 0.3, 0.46, 0.6, 0.68, 0.8, 0.9, 1.0]
const KEY_DISTORT = [0.32, 0.22, 0.46, 0.38, 0.4, 0.52, 0.28, 0.26, 0.4]
const KEY_SPEED = [1.3, 0.7, 1.9, 1.1, 1.3, 0.85, 0.9, 0.6, 1.2]
const KEY_HEX = [
  '#e8cf8e',
  '#f2dca0',
  '#e7c578',
  '#f0d79a',
  '#d9b25e',
  '#C9A24B',
  '#f4e3b4',
  '#e3c074',
  '#efd89a',
]
const KEY_COLORS = KEY_HEX.map((h) => new THREE.Color(h))

function sampleSegment(scroll: number) {
  const s = clamp(scroll)
  let i = 0
  while (i < KEY_AT.length - 1 && s > KEY_AT[i + 1]) i++
  const a = KEY_AT[i]
  const b = KEY_AT[Math.min(i + 1, KEY_AT.length - 1)]
  const t = b === a ? 0 : clamp((s - a) / (b - a))
  return { i, next: Math.min(i + 1, KEY_AT.length - 1), t }
}

export default function Artifact() {
  const group = useRef<THREE.Group>(null)
  const shell = useRef<DistortMat>(null)
  const core = useRef<THREE.Mesh>(null)

  const reducedMotion = useStore((s) => s.reducedMotion)
  const isMobile = useStore((s) => s.isMobile)

  const tmpColor = useMemo(() => new THREE.Color(), [])
  const detail = isMobile ? 6 : 24

  useFrame((state, dt) => {
    const { scroll, pointer } = useStore.getState()
    const d = Math.min(dt, 1 / 30)

    // ---- morph: sample keyframes and ease toward them ----
    const { i, next, t } = sampleSegment(scroll)
    const targetDistort = THREE.MathUtils.lerp(KEY_DISTORT[i], KEY_DISTORT[next], t)
    const targetSpeed = THREE.MathUtils.lerp(KEY_SPEED[i], KEY_SPEED[next], t)
    tmpColor.copy(KEY_COLORS[i]).lerp(KEY_COLORS[next], t)

    if (shell.current) {
      shell.current.distort = damp(shell.current.distort, reducedMotion ? 0.18 : targetDistort, 4, d)
      shell.current.speed = reducedMotion ? 0 : THREE.MathUtils.lerp(shell.current.speed, targetSpeed, 0.05)
      shell.current.color.lerp(tmpColor, 0.05)
      shell.current.attenuationColor.lerp(tmpColor, 0.05)
    }

    if (group.current) {
      // gentle continuous rotation (off for reduced motion)
      if (!reducedMotion) {
        group.current.rotation.y += d * 0.18
        group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.08
      }
      // pointer parallax tilt
      const px = reducedMotion ? 0 : pointer.x
      const py = reducedMotion ? 0 : pointer.y
      group.current.rotation.z = damp(group.current.rotation.z, px * 0.12, 3, d)
      group.current.position.y = damp(group.current.position.y, -py * 0.18, 3, d)
      // subtle breathing scale
      const breathe = reducedMotion ? 1 : 1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.015
      group.current.scale.setScalar(breathe)
    }

    if (core.current && !reducedMotion) {
      core.current.rotation.y -= d * 0.4
      core.current.rotation.x += d * 0.12
    }
  })

  return (
    <group ref={group} position={[1.15, 0.05, 0]}>
      {/* outer shell — luminous liquid gold glass */}
      <mesh castShadow>
        <icosahedronGeometry args={[1.2, detail]} />
        <MeshDistortMaterial
          ref={shell as never}
          distort={0.32}
          speed={1.3}
          color="#e8cf8e"
          roughness={0.08}
          metalness={0.15}
          transmission={0.7}
          thickness={2.2}
          ior={1.5}
          attenuationDistance={1.6}
          attenuationColor="#caa657"
          clearcoat={1}
          clearcoatRoughness={0.1}
          iridescence={0.7}
          iridescenceIOR={1.3}
          iridescenceThicknessRange={[120, 680]}
          emissive="#4a3410"
          emissiveIntensity={0.24}
          envMapIntensity={2.6}
          transparent
        />
      </mesh>

      {/* inner liquid-chrome core (desktop only) — gives the glass something to refract */}
      {!isMobile && (
        <mesh ref={core} scale={0.46}>
          <icosahedronGeometry args={[1, 8]} />
          <meshPhysicalMaterial
            color="#caa657"
            metalness={1}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.1}
            envMapIntensity={2.8}
          />
        </mesh>
      )}
    </group>
  )
}
