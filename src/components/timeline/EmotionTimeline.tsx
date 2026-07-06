import { memo, forwardRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTimeline } from '@/stores'
import type { TimelineEntry } from '@/types'

const TimelineDot = forwardRef<HTMLDivElement, { entry: TimelineEntry; index: number }>(
  ({ entry, index }, ref) => {
    const isLatest = index === 0
    const { primary } = entry.theme

    return (
      <motion.div
        ref={ref} // هنا بقى يقدر يستقبل الـ ref
        layout
        initial={{ opacity: 0, scale: 0.5, x: -20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        exit={{ opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        title={`${entry.theme.label} · ${Math.round(entry.intensity * 100)}% · ${new Date(entry.timestamp).toLocaleTimeString()}`}
        className="relative min-w-[32px] h-8 rounded-lg flex items-center justify-center text-sm cursor-default flex-shrink-0 border transition-all duration-300 hover:scale-110"
        style={{
          borderColor: isLatest ? primary : 'rgba(255,255,255,0.08)',
          background: isLatest ? `${primary}22` : 'rgba(255,255,255,0.04)',
          boxShadow: isLatest ? `0 0 12px ${primary}55` : 'none',
          transform: isLatest ? 'scale(1.12)' : 'scale(1)',
        }}
      >
        {entry.theme.emoji}
        {isLatest && (
          <motion.div
            className="absolute inset-0 rounded-lg"
            style={{ border: `1px solid ${primary}` }}
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </motion.div>
    )
  }
)

export const EmotionTimeline = memo(function EmotionTimeline() {
  const entries = useTimeline()

  return (
    <div className="w-full max-w-[620px]">
      <p className="font-mono text-[9px] tracking-[0.2em] opacity-30 mb-2 uppercase">
        Emotional Journey
      </p>
      <div
        className="flex gap-[6px] overflow-x-auto pb-1"
        style={{ scrollbarWidth: 'none' }}
        role="list"
        aria-label="Emotion timeline"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {entries.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.15 }}
              exit={{ opacity: 0 }}
              className="min-w-[32px] h-8 rounded-lg flex items-center justify-center text-sm border border-white/10 text-white/30 cursor-default"
            >
              —
            </motion.div>
          ) : (
            entries.map((entry, i) => (
              <TimelineDot key={entry.id} entry={entry} index={i} />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  )
})
