import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere, Stars } from '@react-three/drei'
import * as THREE from 'three'

interface SadSceneProps {
  intensity: number
}

export function SadScene({ intensity }: SadSceneProps) {
  const orbRef = useRef<THREE.Mesh>(null)
  const wireRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (orbRef.current) {
      orbRef.current.rotation.y += 0.002
      orbRef.current.rotation.x = Math.sin(t * 0.3) * 0.1
      orbRef.current.position.y = -0.2 + Math.sin(t * 0.5) * 0.05
      orbRef.current.scale.setScalar(0.9 + Math.sin(t) * 0.02)
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = t * 0.001
    }
  })

  return (
    <>
      {/* ✅ fog الصح - جوه R3F بيبقى lowercase attach */}
      <fog attach="fog" args={['#020308', 4, 15]} />

      <ambientLight intensity={0.05 + intensity * 0.08} color="#2C3E8C" />
      <pointLight position={[0, 2, 2]} intensity={0.6 + intensity * 0.8} color="#5F7ADB" />
      <pointLight position={[0, -3, 1]} intensity={0.3} color="#1a1a4e" />

      <Stars radius={60} depth={30} count={2000} factor={2} saturation={0} fade speed={0.2} />

      <Sphere ref={orbRef} args={[0.8, 64, 64]}>
        <MeshDistortMaterial
          color="#2C3E8C"
          emissive="#5F7ADB"
          emissiveIntensity={0.1 + intensity * 0.3}
          distort={0.05 + intensity * 0.15}
          speed={0.5}
          roughness={0.4}
          metalness={0.1}
          transparent
          opacity={0.9}
        />
      </Sphere>

      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.1, 2]} />
        <meshBasicMaterial
          color="#5F7ADB"
          wireframe
          transparent
          opacity={0.08 + intensity * 0.06}
        />
      </mesh>

      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[(i - 4) * 0.5, -1.5 - i * 0.3, -i * 0.2]}>
          <sphereGeometry args={[0.015 + (i % 3) * 0.01, 8, 8]} />
          <meshBasicMaterial
            color="#8BA3F5"
            transparent
            opacity={0.3 + intensity * 0.3}
          />
        </mesh>
      ))}
    </>
  )
}