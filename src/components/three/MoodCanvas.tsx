import { Suspense, lazy, memo } from 'react'
import { Canvas, extend } from '@react-three/fiber'
import { AnimatePresence } from 'framer-motion'
import { useMood, useIntensity, useSettings } from '@/stores'
import { MOOD_THEMES } from '@/constants/moods'
import type { MoodType } from '@/types'
import { Color, Fog } from 'three'

// لازم extend عشان نقدر نستخدم <color /> و <fog />
extend({ Color, Fog })

// Lazy-load each scene
const HappyScene   = lazy(() => import('@/scenes/HappyScene/HappyScene').then(m => ({ default: m.HappyScene })))
const SadScene     = lazy(() => import('@/scenes/SadScene/SadScene').then(m => ({ default: m.SadScene })))
const AngryScene   = lazy(() => import('@/scenes/AngryScene/AngryScene').then(m => ({ default: m.AngryScene })))
const CalmScene    = lazy(() => import('@/scenes/CalmScene/CalmScene').then(m => ({ default: m.CalmScene })))
const AnxietyScene = lazy(() => import('@/scenes/AnxietyScene/AnxietyScene').then(m => ({ default: m.AnxietyScene })))
const NeutralScene = lazy(() => import('@/scenes/NeutralScene/NeutralScene').then(m => ({ default: m.NeutralScene })))

function SceneSelector({ mood, intensity }: { mood: MoodType; intensity: number }) {
  switch (mood) {
    case 'happy':   return <HappyScene intensity={intensity} />
    case 'sad':     return <SadScene intensity={intensity} />
    case 'angry':   return <AngryScene intensity={intensity} />
    case 'calm':    return <CalmScene intensity={intensity} />
    case 'anxious': return <AnxietyScene intensity={intensity} />
    default:        return <NeutralScene />
  }
}

function MoodCanvasInner() {
  const mood = useMood()
  const intensity = useIntensity()
  const theme = MOOD_THEMES[mood]

  return (
    <Suspense fallback={null}>
      <color attach="background" args={[theme.background]} />
      <fog attach="fog" args={[theme.background, 8, 20]} />
      <SceneSelector mood={mood} intensity={intensity} />
    </Suspense>
  )
}

export const MoodCanvas = memo(function MoodCanvas() {
  const { reducedMotion } = useSettings()

  return (
    <Canvas
      className="absolute inset-0"
      camera={{ position: [0, 0, 5], fov: 70 }}
      dpr={[1, reducedMotion ? 1 : 2]}
      frameloop={reducedMotion ? 'demand' : 'always'}
      gl={{ antialias: true, alpha: false }}
    >
      <MoodCanvasInner />
    </Canvas>
  )
})
