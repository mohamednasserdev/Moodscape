import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

interface AnxietySceneProps {
  intensity: number
}

export function AnxietyScene({ intensity }: AnxietySceneProps) {
  const orbRef = useRef<THREE.Mesh>(null)
  const fragmentsRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (orbRef.current) {
      orbRef.current.rotation.x += 0.01 + Math.sin(t * 7) * 0.01
      orbRef.current.rotation.y += 0.012 + Math.cos(t * 5) * 0.008
      orbRef.current.position.x = Math.sin(t * 9) * 0.06 * intensity
      orbRef.current.position.y = Math.cos(t * 7) * 0.05 * intensity
      orbRef.current.scale.setScalar(1 + Math.sin(t * 11) * 0.04 * intensity)
    }
    if (fragmentsRef.current) {
      fragmentsRef.current.children.forEach((child, i) => {
        child.rotation.x += (0.005 + i * 0.003) * (1 + intensity)
        child.rotation.y += (0.007 + i * 0.002) * (1 + intensity)
        const jitter = intensity * 0.02
        child.position.x += (Math.random() - 0.5) * jitter
        child.position.y += (Math.random() - 0.5) * jitter
      })
    }

    state.camera.position.x = Math.sin(t * 4) * 0.05 * intensity
    state.camera.position.y = Math.cos(t * 3) * 0.04 * intensity
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <>
      <ambientLight intensity={0.1 + intensity * 0.15} color="#9B59B6" />
      <pointLight position={[2, 2, 2]} intensity={1.3 + intensity * 1.8} color="#E056FD" />
      <pointLight position={[-2, -1, 1]} intensity={0.8 + intensity} color="#9B59B6" />

      <Sphere ref={orbRef} args={[0.8, 32, 32]}>
        <MeshDistortMaterial
          color="#9B59B6"
          emissive="#E056FD"
          emissiveIntensity={0.15 + intensity * 0.5}
          distort={0.2 + intensity * 0.5}
          speed={3 + intensity * 4}
          roughness={0.2}
          metalness={0.3}
        />
      </Sphere>

      <group ref={fragmentsRef}>
        {Array.from({ length: 10 }).map((_, i) => {
          const angle = (i / 10) * Math.PI * 2
          const r = 1.5 + (i % 3) * 0.3
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * r, (i % 5 - 2) * 0.4, Math.sin(angle) * r * 0.5 - 1]}
            >
              <octahedronGeometry args={[0.05 + (i % 4) * 0.03, 0]} />
              <meshPhongMaterial
                color="#E056FD"
                emissive="#9B59B6"
                emissiveIntensity={0.3}
                transparent
                opacity={0.4 + intensity * 0.4}
              />
            </mesh>
          )
        })}
      </group>

      <mesh rotation={[Math.PI / 3, 0, Math.PI / 7]}>
        <torusGeometry args={[1.6, 0.009, 8, 60]} />
        <meshBasicMaterial color="#E056FD" transparent opacity={0.15 + intensity * 0.2} />
      </mesh>
    </>
  )
}
