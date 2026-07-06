import { useEffect, useRef, useState, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMood, useInputText } from '@/stores'
import { MOOD_THEMES } from '@/constants/moods'

export const TypingRipple = memo(function TypingRipple() {
  const mood = useMood()
  const inputText = useInputText()
  const theme = MOOD_THEMES[mood]
  const prevLenRef = useRef(0)
  const [rippleKey, setRippleKey] = useState(0)

  useEffect(() => {
    if (inputText.length !== prevLenRef.current) {
      prevLenRef.current = inputText.length
      setRippleKey(k => k + 1)
    }
  }, [inputText])

  return (
    <AnimatePresence>
      <motion.div
        key={rippleKey}
        className="absolute inset-[-2px] rounded-[18px] pointer-events-none"
        style={{
          border: `1px solid ${theme.primary}`,
          zIndex: 2,
        }}
        initial={{ opacity: 0.8, scale: 1 }}
        animate={{ opacity: 0, scale: 1.04 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
    </AnimatePresence>
  )
})