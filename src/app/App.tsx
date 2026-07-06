import { Suspense } from 'react'
import { MoodCanvas } from '@/components/three/MoodCanvas'
import { ParticleCanvas } from '@/features/particle-engine/ParticleCanvas'
import { Header } from '@/components/ui/Header'
import { Footer } from '@/components/ui/Footer'
import { HeroText } from '@/components/ui/HeroText'
import { MoodBadge } from '@/components/ui/MoodBadge'
import { ThoughtInput } from '@/components/mood/ThoughtInput'
import { EmotionTimeline } from '@/components/timeline/EmotionTimeline'
import { MoodTransitionFlash } from '@/components/ui/MoodTransitionFlash'
import { CursorTrail } from '@/components/ui/CursorTrail'
import { MorphingBackground } from '@/components/ui/MorphingBackground'
import { useThemeEngine } from '@/hooks/useThemeEngine'

function UILayer() {
  useThemeEngine();

  return (
    <div
      className="absolute inset-0 flex flex-col pointer-events-none"
      style={{ zIndex: 10 }}
    >
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center gap-64 px-10 pointer-events-none">
        <HeroText />

        <div className="pointer-events-auto w-full flex flex-col items-center gap-3 mt-64  relative">
          <MoodBadge />
          <ThoughtInput />
          <EmotionTimeline />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <div className="relative w-full h-full overflow-hidden" id="moodscape-app">
      {/* Skip-to-content for accessibility */}
      <a
        href="#thought-input"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to input
      </a>

      <Suspense fallback={null}>
        <MoodCanvas />
      </Suspense>

      <MorphingBackground />

{/* Particles */}
<ParticleCanvas />

{/* Cursor trail */}
<CursorTrail />

{/* Mood transition flash */}
<MoodTransitionFlash />

{/* UI */}
<UILayer />
    </div>
  );
}
