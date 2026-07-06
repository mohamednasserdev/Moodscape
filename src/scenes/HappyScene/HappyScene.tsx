import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere, Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

interface HappySceneProps {
  intensity: number
}

export function HappyScene({ intensity }: HappySceneProps) {
  const orbRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (orbRef.current) {
      orbRef.current.rotation.y += 0.006 + intensity * 0.01
      orbRef.current.rotation.x = Math.sin(t * 0.8) * 0.2
      orbRef.current.position.y = Math.sin(t * 1.2) * 0.15
      orbRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.04 * intensity)
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.003 + intensity * 0.008
    }
  })

  return (
    <>
      <ambientLight intensity={0.2 + intensity * 0.3} color="#FECA57" />
      <pointLight position={[3, 3, 3]} intensity={1.5 + intensity * 2} color="#FF9F43" />
      <pointLight position={[-3, -2, 2]} intensity={1.0} color="#FECA57" />

      <Stars radius={80} depth={40} count={3000} factor={3} saturation={0} fade speed={0.5} />

      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <Sphere ref={orbRef} args={[0.8, 64, 64]}>
          <MeshDistortMaterial
            color="#FF9F43"
            emissive="#FF9F43"
            emissiveIntensity={0.2 + intensity * 0.5}
            distort={0.2 + intensity * 0.3}
            speed={2}
            roughness={0.1}
            metalness={0.3}
          />
        </Sphere>
      </Float>

      <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.4, 0.012, 16, 80]} />
        <meshBasicMaterial color="#FF9F43" transparent opacity={0.3 + intensity * 0.3} />
      </mesh>

      <mesh rotation={[-Math.PI / 3, 0, Math.PI / 5]}>
        <torusGeometry args={[1.9, 0.006, 8, 80]} />
        <meshBasicMaterial color="#FECA57" transparent opacity={0.15} />
      </mesh>

      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2
        const r = 2.0 + (i % 2) * 0.4
        return (
          <Float key={i} speed={0.5 + i * 0.2} floatIntensity={0.4} rotationIntensity={0.2}>
            <mesh position={[Math.cos(angle) * r, (i % 3 - 1) * 0.6, Math.sin(angle) * r - 1]}>
              <icosahedronGeometry args={[0.06 + (i % 3) * 0.04, 1]} />
              <meshPhongMaterial color="#FECA57" emissive="#FECA57" emissiveIntensity={0.6} transparent opacity={0.7} />
            </mesh>
          </Float>
        )
      })}
    </>
  )
}
