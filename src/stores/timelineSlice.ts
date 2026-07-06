import { MAX_TIMELINE_ENTRIES } from '@/constants/moods'
import type { TimelineEntry } from '@/types'

export interface TimelineSlice {
  entries: TimelineEntry[]
  addEntry: (entry: TimelineEntry) => void
  clearTimeline: () => void
}

export const createTimelineSlice = (set: (fn: (state: TimelineSlice) => Partial<TimelineSlice>) => void): TimelineSlice => ({
  entries: [],

  addEntry: (entry) =>
    set((state) => ({
      entries: [entry, ...state.entries].slice(0, MAX_TIMELINE_ENTRIES),
    })),

  clearTimeline: () => set(() => ({ entries: [] })),
})
