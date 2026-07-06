import { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMood, useIntensity, useConfidence } from '@/stores'
import { MOOD_THEMES } from '@/constants/moods'

export const MoodBadge = memo(function MoodBadge() {
  const mood = useMood()
  const intensity = useIntensity()
  const confidence = useConfidence()
  const theme = MOOD_THEMES[mood]

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={mood}
        className="absolute top-5 right-6 font-mono text-[10px] tracking-[0.15em] uppercase px-[10px] py-[5px] rounded-md border border-white/10 glass pointer-events-none"
        initial={{ opacity: 0, scale: 0.8, y: -8 }}
        animate={{ opacity: 0.75, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: -8 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        aria-live="polite"
        aria-label={`Current mood: ${theme.label}, intensity ${Math.round(intensity * 100)}%`}
      >
        {theme.emoji} {theme.label}
      </motion.div>
    </AnimatePresence>
  )
})
