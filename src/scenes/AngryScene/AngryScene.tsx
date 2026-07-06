import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

interface AngrySceneProps {
  intensity: number
}

export function AngryScene({ intensity }: AngrySceneProps) {
  const orbRef = useRef<THREE.Mesh>(null)
  const cameraTargetRef = useRef({ x: 0, y: 0 })

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const shake = intensity * 0.04

    if (orbRef.current) {
      orbRef.current.rotation.x += 0.02 + intensity * 0.03
      orbRef.current.rotation.y += 0.02 + intensity * 0.02
      orbRef.current.position.x = (Math.random() - 0.5) * shake
      orbRef.current.position.y = (Math.random() - 0.5) * shake
      orbRef.current.scale.setScalar(1 + intensity * 0.15 + Math.sin(t * 8) * 0.05)
    }

    // Camera shake
    state.camera.position.x = (Math.random() - 0.5) * shake * 0.5
    state.camera.position.y = (Math.random() - 0.5) * shake * 0.5
  })

  return (
    <>
      <ambientLight intensity={0.15 + intensity * 0.2} color="#FF3860" />
      <pointLight position={[2, 2, 2]} intensity={2 + intensity * 3} color="#E84393" />
      <pointLight position={[-2, -2, 1]} intensity={1.5 + intensity * 2} color="#FF3860" />
      <pointLight position={[0, 0, 3]} intensity={1 + intensity} color="#FF6B35" />

      <Sphere ref={orbRef} args={[0.8, 32, 32]}>
        <MeshDistortMaterial
          color="#E84393"
          emissive="#FF3860"
          emissiveIntensity={0.3 + intensity * 0.8}
          distort={0.3 + intensity * 0.6}
          speed={5 + intensity * 5}
          roughness={0.05}
          metalness={0.6}
        />
      </Sphere>

      {/* Chaotic geometry shards */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 1.8, Math.sin(angle) * 1.2, (Math.random() - 0.5) * 0.5]}
            rotation={[Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]}
          >
            <tetrahedronGeometry args={[0.15 + (i % 3) * 0.08, 0]} />
            <meshPhongMaterial
              color="#E84393"
              emissive="#E84393"
              emissiveIntensity={0.4}
              transparent
              opacity={0.5 + intensity * 0.4}
            />
          </mesh>
        )
      })}

      <mesh rotation={[Math.PI / 6, 0, 0]}>
        <torusGeometry args={[1.5, 0.015, 8, 60]} />
        <meshBasicMaterial color="#FF3860" transparent opacity={0.25 + intensity * 0.3} />
      </mesh>
    </>
  )
}
