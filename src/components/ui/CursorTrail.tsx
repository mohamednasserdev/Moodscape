import { useEffect, useRef, memo } from 'react'
import { useMood } from '@/stores'
import { MOOD_THEMES } from '@/constants/moods'

interface TrailPoint {
  x: number
  y: number
  alpha: number
  size: number
  id: number
}

export const CursorTrail = memo(function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointsRef = useRef<TrailPoint[]>([])
  const rafRef = useRef<number>(0)
  const counterRef = useRef(0)
  const mood = useMood()
  const moodRef = useRef(mood)

  useEffect(() => {
    moodRef.current = mood
  }, [mood])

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

    const onMouseMove = (e: MouseEvent) => {
      counterRef.current++
      pointsRef.current.push({
        x: e.clientX,
        y: e.clientY,
        alpha: 1,
        size: 4 + Math.random() * 3,
        id: counterRef.current,
      })
      if (pointsRef.current.length > 40) {
        pointsRef.current.shift()
      }
    }
    window.addEventListener('mousemove', onMouseMove)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const theme = MOOD_THEMES[moodRef.current]
      const color = theme.primary

      pointsRef.current = pointsRef.current.filter(p => p.alpha > 0.02)

      pointsRef.current.forEach((p, i) => {
        const progress = i / pointsRef.current.length
        ctx.globalAlpha = p.alpha * progress * 0.7
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * progress, 0, Math.PI * 2)
        ctx.fill()
        p.alpha *= 0.88
        p.size *= 0.97
      })

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 8 }}
      aria-hidden="true"
    />
  )
})