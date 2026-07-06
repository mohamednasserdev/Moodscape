import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere, Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

interface CalmSceneProps {
  intensity: number
}

export function CalmScene({ intensity }: CalmSceneProps) {
  const orbRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (orbRef.current) {
      orbRef.current.rotation.y += 0.003
      orbRef.current.position.y = Math.sin(t * 0.4) * 0.12
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += 0.002
    if (ring2Ref.current) ring2Ref.current.rotation.x += 0.001

    state.camera.position.x = Math.sin(t * 0.15) * 0.2
    state.camera.position.y = Math.cos(t * 0.12) * 0.1
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <>
      <ambientLight intensity={0.15 + intensity * 0.2} color="#6FFFE9" />
      <pointLight position={[2, 3, 2]} intensity={1.2 + intensity * 1.5} color="#26D0CE" />
      <pointLight position={[-2, -1, 2]} intensity={0.8} color="#6FFFE9" />

      <Stars radius={100} depth={50} count={4000} factor={2} saturation={0} fade speed={0.3} />

      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.8}>
        <Sphere ref={orbRef} args={[0.8, 64, 64]}>
          <MeshDistortMaterial
            color="#26D0CE"
            emissive="#26D0CE"
            emissiveIntensity={0.15 + intensity * 0.35}
            distort={0.1 + intensity * 0.1}
            speed={0.8}
            roughness={0.1}
            metalness={0.2}
            transparent
            opacity={0.9}
          />
        </Sphere>
      </Float>

      <mesh ref={ring1Ref} rotation={[Math.PI / 5, 0, 0]}>
        <torusGeometry args={[1.5, 0.008, 16, 100]} />
        <meshBasicMaterial color="#26D0CE" transparent opacity={0.2 + intensity * 0.2} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[0, Math.PI / 4, Math.PI / 6]}>
        <torusGeometry args={[2.0, 0.005, 8, 100]} />
        <meshBasicMaterial color="#6FFFE9" transparent opacity={0.1 + intensity * 0.12} />
      </mesh>

      {Array.from({ length: 5 }).map((_, i) => {
        const angle = (i / 5) * Math.PI * 2
        return (
          <Float key={i} speed={0.3 + i * 0.15} floatIntensity={0.6} rotationIntensity={0.1}>
            <mesh position={[Math.cos(angle) * 2.2, Math.sin(angle * 0.5) * 0.5, Math.sin(angle) * 1.5 - 1]}>
              <sphereGeometry args={[0.04 + (i % 2) * 0.03, 16, 16]} />
              <meshPhongMaterial color="#6FFFE9" emissive="#26D0CE" emissiveIntensity={0.5} transparent opacity={0.6} />
            </mesh>
          </Float>
        )
      })}
    </>
  )
}
