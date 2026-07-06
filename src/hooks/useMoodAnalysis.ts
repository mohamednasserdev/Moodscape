import { useCallback, useRef } from 'react'
import { analyzeMood } from '@/features/mood-engine'
import { useMoodActions, useMood, useIntensity } from '@/stores'
import { MOOD_THEMES, ANALYSIS_DEBOUNCE_MS, MAX_CHAR_COUNT } from '@/constants/moods'
import type { TimelineEntry } from '@/types'
import { nanoid } from '@/utils/nanoid'

export function useMoodAnalysis() {
  const { setMoodResult, setInputText, addEntry, resetMood } = useMoodActions()
  const currentMood = useMood()
  const currentIntensity = useIntensity()
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const analyze = useCallback(
    (text: string) => {
      const sliced = text.slice(0, MAX_CHAR_COUNT)
      setInputText(sliced)

      if (timerRef.current) clearTimeout(timerRef.current)

      timerRef.current = setTimeout(() => {
        const result = analyzeMood(sliced)
        setMoodResult(result)

        if (result.intensity > 0.12 && result.mood !== 'neutral') {
          const prevMood = currentMood
          if (prevMood !== result.mood || Math.abs(result.intensity - currentIntensity) > 0.15) {
            const entry: TimelineEntry = {
              id: nanoid(),
              mood: result.mood,
              intensity: result.intensity,
              confidence: result.confidence,
              timestamp: Date.now(),
              text: sliced.slice(0, 60),
              theme: MOOD_THEMES[result.mood],
            }
            addEntry(entry)
          }
        }
      }, ANALYSIS_DEBOUNCE_MS)
    },
    [setMoodResult, setInputText, addEntry, currentMood, currentIntensity]
  )

  const clear = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    resetMood()
  }, [resetMood])

  return { analyze, clear }
}
