import { z } from "zod";

export type MoodType =
  | "happy"
  | "sad"
  | "angry"
  | "calm"
  | "anxious"
  | "neutral";

export const MoodResultSchema = z.object({
  mood: z.enum(["happy", "sad", "angry", "calm", "anxious", "neutral"]),
  intensity: z.number().min(0).max(1),
  confidence: z.number().min(0).max(1),
  dominantKeywords: z.array(z.string()),
});
export type MoodResult = z.infer<typeof MoodResultSchema>;

export interface MoodTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  fogColor: [number, number, number];
  glowColor: string;
  particleColor: string;
  ambientIntensity: number;
  heroTitle: string;
  heroTitleAr: string;
  emoji: string;
  label: string;
}

export interface TimelineEntry {
  id: string;
  mood: MoodType;
  intensity: number;
  confidence: number;
  timestamp: number;
  text: string;
  theme: MoodTheme;
}

export interface MotionConfig {
  orbSpeed: number;
  orbAmplitude: number;
  cameraShake: number;
  particleDensity: number;
  particleSpeed: number;
  gravity: number;
  transitionDuration: number;
}

export type ParticleSystemType =
  | "warm"
  | "rain"
  | "fire"
  | "wave"
  | "erratic"
  | "drift";

export interface ParticleConfig {
  type: ParticleSystemType;
  count: number;
  color: string;
  speed: number;
  size: number;
  opacity: number;
}

export interface AppSettings {
  reducedMotion: boolean;
  audioEnabled: boolean;
  particlesEnabled: boolean;
  highContrast: boolean;
  debugMode: boolean;
}
