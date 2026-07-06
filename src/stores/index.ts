import { create } from 'zustand'
import { createMoodSlice, type MoodSlice } from './moodSlice'
import { createTimelineSlice, type TimelineSlice } from './timelineSlice'
import { createSettingsSlice, type SettingsSlice } from './settingsSlice'

type StoreState = MoodSlice & TimelineSlice & SettingsSlice

export const useAppStore = create<StoreState>((set) => ({
  ...createMoodSlice(set as Parameters<typeof createMoodSlice>[0]),
  ...createTimelineSlice(set as Parameters<typeof createTimelineSlice>[0]),
  ...createSettingsSlice(set as Parameters<typeof createSettingsSlice>[0]),
}))

// Typed selectors — keeps components clean
export const useMood = () => useAppStore((s) => s.currentMood)
export const useIntensity = () => useAppStore((s) => s.intensity)
export const useConfidence = () => useAppStore((s) => s.confidence)
export const useInputText = () => useAppStore((s) => s.inputText)
export const useTimeline = () => useAppStore((s) => s.entries)
export const useSettings = () => useAppStore((s) => s.settings)
export const useMoodActions = () =>
  useAppStore((s) => ({
    setMoodResult: s.setMoodResult,
    setInputText: s.setInputText,
    setIsAnalyzing: s.setIsAnalyzing,
    resetMood: s.resetMood,
    addEntry: s.addEntry,
    clearTimeline: s.clearTimeline,
    updateSettings: s.updateSettings,
  }))