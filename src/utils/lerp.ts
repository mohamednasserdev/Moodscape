export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max)

export const mapRange = (
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
) => outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin)
