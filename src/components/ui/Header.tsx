import { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMood, useConfidence } from '@/stores'
import { MOOD_THEMES } from '@/constants/moods'

export const Header = memo(function Header() {
  const mood = useMood()
  const confidence = useConfidence()
  const theme = MOOD_THEMES[mood]

  return (
    <header className="flex items-center justify-between px-8 py-6" role="banner">
      <div className="font-mono text-[13px] font-bold tracking-[0.3em] uppercase opacity-50">
        Moodscape
      </div>

      <div className="flex items-center gap-[10px] font-mono text-[11px] tracking-[0.2em] uppercase opacity-60">
        <motion.div
          className="w-[6px] h-[6px] rounded-full"
          style={{ background: theme.primary }}
          animate={{
            boxShadow: [`0 0 6px ${theme.primary}`, `0 0 12px ${theme.primary}`, `0 0 6px ${theme.primary}`],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <AnimatePresence mode="wait">
          <motion.span
            key={mood}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.4 }}
          >
            {theme.label}
          </motion.span>
        </AnimatePresence>
      </div>
    </header>
  )
})
