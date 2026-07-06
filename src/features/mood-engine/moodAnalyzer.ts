import { MOOD_KEYWORDS } from '@/constants/moods'
import type { MoodResult, MoodType } from '@/types'

// ─── Constants ─────────────────────────────────────────────────────────────────

const NEGATIONS = new Set([
  'not', 'no', 'never', 'dont', "don't", 'doesnt', "doesn't",
  'didnt', "didn't", 'wont', "won't", 'cant', "can't", 'neither',
  'nor', 'without', 'barely', 'hardly', 'scarcely', 'nothing',
  'isnt', "isn't", 'wasnt', "wasn't", 'arent', "aren't", "weren't",
  'havent', "haven't",
  // عربي
  'مش', 'مو', 'ما', 'لا', 'لن', 'لم', 'مب', 'غير', 'بدون', 'بدون ما',
])

const INTENSIFIERS = new Set([
  'very', 'extremely', 'incredibly', 'so', 'really', 'absolutely',
  'deeply', 'terribly', 'insanely', 'totally', 'utterly', 'completely',
  'truly', 'genuinely', 'profoundly', 'overwhelmingly', 'super', 'seriously',
  // عربي
  'جداً', 'جدا', 'كتير', 'أوي', 'اوي', 'للغاية', 'بشدة', 'خالص',
  'قوي', 'موت', 'مره', 'مرة',
])

const OPPOSITE_MOOD: Partial<Record<MoodType, MoodType>> = {
  happy: 'sad',
  sad: 'neutral',
  calm: 'anxious',
  anxious: 'calm',
  angry: 'neutral',
}

// ─── Helpers ───────────────────────────────────────────────────────────────────

// ينظف علامات الترقيم من طرفي الكلمة بس — يدعم عربي وإنجليزي
function cleanWord(word: string): string {
  return word.replace(/^[\s\u060C\u061B\u061F\u060C!?.;:()"،؟]+|[\s\u060C\u061B\u061F\u060C!?.;:()"،؟]+$/g, '')
}

// هل فيه negation في الـ 3 كلمات اللي قبل الكلمة دي؟
function isNegated(wordIndex: number, words: string[]): boolean {
  const start = Math.max(0, wordIndex - 3)
  for (let i = start; i < wordIndex; i++) {
    if (NEGATIONS.has(words[i])) return true
  }
  return false
}

// هل فيه intensifier قريب؟
function getIntensityMultiplier(wordIndex: number, words: string[]): number {
  const start = Math.max(0, wordIndex - 2)
  let multiplier = 1
  for (let i = start; i < wordIndex; i++) {
    if (INTENSIFIERS.has(words[i])) multiplier = Math.min(multiplier * 1.35, 2.0)
  }
  return multiplier
}

// ─── Core Scoring ──────────────────────────────────────────────────────────────

interface KeywordScore {
  mood: MoodType
  count: number
  negatedCount: number
  matchedWords: string[]
}

function scoreKeywords(words: string[], fullText: string): KeywordScore[] {
  return (
    Object.entries(MOOD_KEYWORDS) as [Exclude<MoodType, 'neutral'>, string[]][]
  ).map(([mood, keywords]) => {
    const matched: string[] = []
    let negatedCount = 0

    for (const keyword of keywords) {
      // multi-word phrase — نشوفها في النص الكامل
      if (keyword.includes(' ')) {
        if (fullText.includes(keyword) && !matched.includes(keyword)) {
          matched.push(keyword)
        }
        continue
      }

      // single word — exact match مع كل كلمة
      for (let i = 0; i < words.length; i++) {
        if (words[i] === keyword && !matched.includes(keyword)) {
          if (isNegated(i, words)) {
            negatedCount++
          } else {
            matched.push(keyword)
          }
          break
        }
      }
    }

    return { mood, count: matched.length, negatedCount, matchedWords: matched }
  })
}

// ─── Main Export ───────────────────────────────────────────────────────────────

export function analyzeMood(text: string): MoodResult {
  const trimmed = text.trim()

  if (!trimmed || trimmed.length < 2) {
    return { mood: 'neutral', intensity: 0, confidence: 0, dominantKeywords: [] }
  }

  // نحول للـ lowercase بس للإنجليزي — العربي مش عنده lower/upper
  const normalized = trimmed.toLowerCase()

  // نقسم الكلمات — بندعم المسافات العربية وعلامات الترقيم العربية
  const words = normalized
    .split(/[\s,!?.;:()"،؟\u060C\u061B\u061F]+/)
    .map(cleanWord)
    .filter((w) => w.length > 0)

  const scores = scoreKeywords(words, normalized)

  // ── نحسب الـ effective counts مع الـ negation ──────────────────
  const effectiveCounts: Record<string, number> = {}
  const allMatchedWords: Record<string, string[]> = {}

  for (const score of scores) {
    effectiveCounts[score.mood] = (effectiveCounts[score.mood] || 0) + score.count
    allMatchedWords[score.mood] = score.matchedWords

    if (score.negatedCount > 0) {
      const opposite = OPPOSITE_MOOD[score.mood as MoodType] ?? 'neutral'
      effectiveCounts[opposite] = (effectiveCounts[opposite] || 0) + score.negatedCount
    }
  }

  const total = Object.values(effectiveCounts).reduce((a, b) => a + b, 0)

  if (total === 0) {
    return {
      mood: 'neutral',
      intensity: Math.min(words.length / 25, 0.35),
      confidence: 0.1,
      dominantKeywords: [],
    }
  }

  // ── نرتب ونطلع الأعلى ──────────────────────────────────────────
  const sorted = Object.entries(effectiveCounts).sort((a, b) => b[1] - a[1])
  const [bestMood, bestCount] = sorted[0]
  const runnerCount = sorted[1]?.[1] ?? 0

  // intensity + intensifier
  let intensityMultiplier = 1
  for (let i = 0; i < words.length; i++) {
    intensityMultiplier = Math.max(intensityMultiplier, getIntensityMultiplier(i, words))
  }

  const rawIntensity =
    0.15 + (bestCount / Math.max(words.length, 1)) * 3 * intensityMultiplier
  const intensity = Math.min(Math.max(rawIntensity, 0.1), 1)

  const dominance = runnerCount > 0 ? bestCount / (bestCount + runnerCount) : 1
  const confidence = Math.min(0.3 + dominance * 0.7, 1)

  return {
    mood: bestMood as MoodType,
    intensity,
    confidence,
    dominantKeywords: (allMatchedWords[bestMood] ?? []).slice(0, 5),
  }
}