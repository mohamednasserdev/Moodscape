import { useEffect, useRef, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMood } from '@/stores'
import { MOOD_THEMES } from '@/constants/moods'

export const MoodTransitionFlash = memo(function MoodTransitionFlash() {
  const mood = useMood()
  const prevMoodRef = useRef(mood)
  const flashRef = useRef(false)

  useEffect(() => {
    if (prevMoodRef.current !== mood) {
      flashRef.current = true
      prevMoodRef.current = mood
    }
  }, [mood])

  const theme = MOOD_THEMES[mood]

  return (
    <AnimatePresence>
      <motion.div
        key={mood + '-flash'}
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, ${theme.primary}33 0%, transparent 70%)`,
          zIndex: 50,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 0] }}
        transition={{ duration: 0.8, ease: 'easeOut', times: [0, 0.2, 1] }}
      />
    </AnimatePresence>
  )
})