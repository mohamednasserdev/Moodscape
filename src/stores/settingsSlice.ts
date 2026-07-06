import type { AppSettings } from '@/types'

export interface SettingsSlice {
  settings: AppSettings
  updateSettings: (partial: Partial<AppSettings>) => void
}

const detectReducedMotion = () =>
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

export const createSettingsSlice = (set: (fn: (state: SettingsSlice) => Partial<SettingsSlice>) => void): SettingsSlice => ({
  settings: {
    reducedMotion: detectReducedMotion(),
    audioEnabled: false,
    particlesEnabled: true,
    highContrast: false,
    debugMode: false,
  },

  updateSettings: (partial) =>
    set((state) => ({
      settings: { ...state.settings, ...partial },
    })),
})
