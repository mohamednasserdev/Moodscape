import type { MoodResult, MoodType } from '@/types'

export interface MoodSlice {
  currentMood: MoodType
  intensity: number
  confidence: number
  dominantKeywords: string[]
  inputText: string
  isAnalyzing: boolean

  setMoodResult: (result: MoodResult) => void
  setInputText: (text: string) => void
  setIsAnalyzing: (v: boolean) => void
  resetMood: () => void
}

export const createMoodSlice = (set: (fn: (state: MoodSlice) => Partial<MoodSlice>) => void): MoodSlice => ({
  currentMood: 'neutral',
  intensity: 0,
  confidence: 0,
  dominantKeywords: [],
  inputText: '',
  isAnalyzing: false,

  setMoodResult: (result) =>
    set(() => ({
      currentMood: result.mood,
      intensity: result.intensity,
      confidence: result.confidence,
      dominantKeywords: result.dominantKeywords,
    })),

  setInputText: (text) => set(() => ({ inputText: text })),
  setIsAnalyzing: (v) => set(() => ({ isAnalyzing: v })),

  resetMood: () =>
    set(() => ({
      currentMood: 'neutral',
      intensity: 0,
      confidence: 0,
      dominantKeywords: [],
      inputText: '',
    })),
})
