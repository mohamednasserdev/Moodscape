import { useEffect, useRef, memo } from 'react'
import { useMood, useIntensity } from '@/stores'
import { MOOD_THEMES } from '@/constants/moods'

export const MorphingBackground = memo(function MorphingBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const mood = useMood()
  const intensity = useIntensity()
  const moodRef = useRef(mood)
  const intensityRef = useRef(intensity)

  useEffect(() => { moodRef.current = mood }, [mood])
  useEffect(() => { intensityRef.current = intensity }, [intensity])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    let t = 0

    // blob state — يتحرك بشكل مستقل
    const blobs = Array.from({ length: 4 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: 180 + i * 60,
      phase: Math.random() * Math.PI * 2,
    }))

    const draw = () => {
      t += 0.004
      const w = canvas.width
      const h = canvas.height
      const theme = MOOD_THEMES[moodRef.current]
      const intens = intensityRef.current

      ctx.clearRect(0, 0, w, h)

      blobs.forEach((blob, i) => {
        // حركة بطيئة
        blob.x += blob.vx * (1 + intens * 0.5)
        blob.y += blob.vy * (1 + intens * 0.5)

        // bounce من الحواف
        if (blob.x < -blob.radius) blob.x = w + blob.radius
        if (blob.x > w + blob.radius) blob.x = -blob.radius
        if (blob.y < -blob.radius) blob.y = h + blob.radius
        if (blob.y > h + blob.radius) blob.y = -blob.radius

        const pulse = 1 + Math.sin(t * 0.8 + blob.phase) * 0.15
        const r = blob.radius * pulse * (0.6 + intens * 0.4)

        const color = i % 2 === 0 ? theme.primary : theme.secondary
        const alpha = 0.04 + intens * 0.06

        const grad = ctx.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, r)
        grad.addColorStop(0, hexToRgba(color, alpha))
        grad.addColorStop(1, hexToRgba(color, 0))

        ctx.beginPath()
        ctx.arc(blob.x, blob.y, r, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()
      })

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
      aria-hidden="true"
    />
  )
})

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${alpha})`
}