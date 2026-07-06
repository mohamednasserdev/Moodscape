import { useRef, useCallback, memo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMood, useIntensity, useInputText } from '@/stores'
import { useMoodAnalysis } from '@/hooks/useMoodAnalysis'
import { MOOD_THEMES, MAX_CHAR_COUNT } from '@/constants/moods'
import { TypingRipple } from '@/components/ui/TypingRipple'

// هل النص عربي؟
function isRTL(text: string): boolean {
  const arabicPattern = /[\u0600-\u06FF]/
  return arabicPattern.test(text)
}

export const ThoughtInput = memo(function ThoughtInput() {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const mood = useMood()
  const intensity = useIntensity()
  const inputText = useInputText()
  const { analyze, clear } = useMoodAnalysis()
  const theme = MOOD_THEMES[mood]
  const [isArabic, setIsArabic] = useState(false)

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setIsArabic(isRTL(e.target.value))
      analyze(e.target.value)
    },
    [analyze]
  )

  const handleClear = useCallback(() => {
    if (textareaRef.current) textareaRef.current.value = ''
    setIsArabic(false)
    clear()
  }, [clear])

  const getAnimation = () => {
    if (mood === 'angry')   return { x: [-1.5, 1.5, -1.5, 1.5, 0] }
    if (mood === 'anxious') return { x: [-1, 0, 1, 0, -1] }
    if (mood === 'calm')    return { scale: [1, 1.006, 1] }
    return {}
  }

  const getTransition = () => {
    if (mood === 'angry')   return { duration: 0.2, repeat: Infinity }
    if (mood === 'anxious') return { duration: 0.35, repeat: Infinity }
    if (mood === 'calm')    return { duration: 6, repeat: Infinity, ease: 'easeInOut' }
    return {}
  }

  return (
    <div className="w-full max-w-[580px]">
      <motion.div
        className="relative rounded-2xl"
        animate={getAnimation()}
        transition={getTransition()}
      >
        {/* Glow border */}
        <motion.div
          className="absolute inset-[-1px] rounded-[17px] z-0"
          style={{
            background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
          }}
          animate={{ opacity: 0.3 + intensity * 0.5 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />

        {/* Typing ripple */}
        <TypingRipple />

        {/* Glass panel */}
        <div
          className="relative z-[1] rounded-[15px] p-5"
          style={{
            background: 'rgba(8, 11, 20, 0.45)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          }}
        >
          <textarea
            ref={textareaRef}
            id="thought-input"
            className="w-full bg-transparent border-none outline-none text-white font-display text-[15px] leading-[1.75] resize-none min-h-[90px] placeholder:text-white/25 transition-all duration-300"
            placeholder={
              isArabic
                ? 'اكتب أي شيء. جملة، شعور، فكرة...'
                : 'Write anything. A sentence, a feeling, a fragment of thought...'
            }
            maxLength={MAX_CHAR_COUNT}
            defaultValue={inputText}
            onChange={handleChange}
            aria-label="Express your thoughts"
            rows={3}
            dir={isArabic ? 'rtl' : 'ltr'}
            style={{
              caretColor: theme.primary,
              textAlign: isArabic ? 'right' : 'left',
              fontFamily: isArabic
                ? "'Cairo', 'Segoe UI', sans-serif"
                : 'var(--font-display)',
            }}
          />

          {/* RTL indicator */}
          <AnimatePresence>
            {isArabic && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="font-mono text-[9px] tracking-widest mb-2"
                style={{ color: theme.primary, opacity: 0.6 }}
              >
                عربي ◈ RTL
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.07]">
            <span className="font-mono text-[10px] text-white/20 tracking-[0.1em]">
              {inputText.length} / {MAX_CHAR_COUNT}
            </span>

            <div
              className="flex-1 h-[2px] bg-white/[0.07] rounded-full mx-3 overflow-hidden"
              role="progressbar"
              aria-valuenow={Math.round(intensity * 100)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
                }}
                animate={{ width: `${intensity * 100}%` }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <button
              onClick={handleClear}
              className="bg-transparent border-none text-white/20 font-mono text-[10px] tracking-[0.1em] cursor-pointer px-2 py-1 rounded-md transition-all duration-300 hover:text-white/50 hover:bg-white/[0.06]"
              aria-label="Clear input"
            >
              CLEAR
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
})