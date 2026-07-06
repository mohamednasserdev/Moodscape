import { useEffect } from "react";
import { MOOD_THEMES } from "@/constants/moods";
import { useMood } from "@/stores";
import type { MoodType } from "@/types";

function hexToRgba(hex: string, alpha: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export function useThemeEngine() {
  const mood = useMood();

  useEffect(() => {
    const theme = MOOD_THEMES[mood as MoodType];
    const root = document.documentElement;

    root.style.setProperty("--mood-primary", theme.primary);
    root.style.setProperty("--mood-secondary", theme.secondary);
    root.style.setProperty("--mood-glow", hexToRgba(theme.primary, 0.35));
  }, [mood]);
}
