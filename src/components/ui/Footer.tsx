import { memo } from 'react'
import { useMood, useIntensity, useConfidence } from '@/stores'
import { MOOD_THEMES } from '@/constants/moods'

export const Footer = memo(function Footer() {
  const mood = useMood()
  const intensity = useIntensity()
  const confidence = useConfidence()
  const theme = MOOD_THEMES[mood]

  return (
    <footer
      className="flex items-center justify-between px-8 py-4 opacity-30"
      role="contentinfo"
    >
      <span className="font-mono text-[9px] tracking-[0.15em] uppercase">
        Living Interface v1.0
      </span>
      <span className="font-mono text-[9px] tracking-[0.15em] uppercase">
        Environment · {theme.label}
      </span>
      <span className="font-mono text-[9px] tracking-[0.15em] uppercase" aria-live="polite">
        Confidence — {Math.round(confidence * 100)}%
      </span>
    </footer>
  )
})
