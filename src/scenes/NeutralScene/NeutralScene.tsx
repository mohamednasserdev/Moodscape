import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere, Stars } from '@react-three/drei'
import * as THREE from 'three'

export function NeutralScene() {
  const orbRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (orbRef.current) {
      orbRef.current.rotation.y += 0.004
      orbRef.current.position.y = Math.sin(t * 0.6) * 0.08
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.002
    }
  })

  return (
    <>
      <ambientLight intensity={0.1} color="#95A5A6" />
      <pointLight position={[3, 3, 3]} intensity={1.0} color="#7F8C8D" />
      <pointLight position={[-2, -2, 2]} intensity={0.6} color="#95A5A6" />
      <Stars radius={80} depth={40} count={2500} factor={2} saturation={0} fade speed={0.3} />

      <Sphere ref={orbRef} args={[0.8, 64, 64]}>
        <MeshDistortMaterial
          color="#7F8C8D"
          emissive="#7F8C8D"
          emissiveIntensity={0.15}
          distort={0.1}
          speed={1}
          roughness={0.3}
          metalness={0.2}
          transparent
          opacity={0.85}
        />
      </Sphere>

      <mesh>
        <icosahedronGeometry args={[1.05, 2]} />
        <meshBasicMaterial color="#7F8C8D" wireframe transparent opacity={0.1} />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.4, 0.012, 16, 80]} />
        <meshBasicMaterial color="#95A5A6" transparent opacity={0.2} />
      </mesh>
    </>
  )
}
