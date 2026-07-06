import { useEffect, useRef, memo } from 'react'
import { useMood, useIntensity, useSettings } from '@/stores'
import { MOOD_THEMES, PARTICLE_CONFIGS } from '@/constants/moods'
import type { ParticleSystemType } from '@/types'

interface Particle {
  x: number; y: number
  vx: number; vy: number
  alpha: number; size: number
  life: number
  type: ParticleSystemType
}

function createParticle(type: ParticleSystemType, w: number, h: number): Particle {
  switch (type) {
    case 'rain':
      return { x: Math.random()*w, y: -20, vx: -0.8+Math.random()*0.3, vy: 8+Math.random()*6, alpha: 0.25+Math.random()*0.35, size: 1+Math.random()*0.8, life: 1, type }
    case 'fire':
      return { x: w/2+(Math.random()-0.5)*180, y: h*0.78, vx: (Math.random()-0.5)*2.5, vy: -2.5-Math.random()*4, alpha: 0.7+Math.random()*0.3, size: 2+Math.random()*4, life: 1, type }
    case 'wave':
      return { x: Math.random()*w, y: h*0.5+(Math.random()-0.5)*h*0.3, vx: 0.4+Math.random()*0.5, vy: 0, alpha: 0.12+Math.random()*0.18, size: 1.5+Math.random()*3, life: 1, type }
    case 'warm':
      return { x: Math.random()*w, y: h+10, vx: (Math.random()-0.5)*1.5, vy: -0.8-Math.random()*1.8, alpha: 0.35+Math.random()*0.5, size: 1+Math.random()*3, life: 1, type }
    case 'erratic':
      return { x: Math.random()*w, y: Math.random()*h, vx: (Math.random()-0.5)*5, vy: (Math.random()-0.5)*5, alpha: 0.25+Math.random()*0.4, size: 1+Math.random()*2, life: Math.random(), type }
    default:
      return { x: Math.random()*w, y: Math.random()*h, vx: (Math.random()-0.5)*0.4, vy: (Math.random()-0.5)*0.4, alpha: 0.06+Math.random()*0.12, size: 1+Math.random()*2, life: 1, type }
  }
}

function updateParticle(p: Particle, now: number): boolean {
  p.x += p.vx; p.y += p.vy
  switch (p.type) {
    case 'fire':
      p.alpha -= 0.018; p.size *= 0.98; p.vx += (Math.random()-0.5)*0.4; break
    case 'erratic':
      p.vx += (Math.random()-0.5)*0.9; p.vy += (Math.random()-0.5)*0.9; p.vx *= 0.91; p.vy *= 0.91; p.life -= 0.018; p.alpha = p.life * 0.55; break
    case 'warm':
      p.alpha -= 0.004; break
    case 'wave':
      p.vy = Math.sin((p.x + now*0.001)*0.015)*0.9; break
  }
  return p.alpha > 0.005 && p.life > 0
}

export const ParticleCanvas = memo(function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const rafRef = useRef<number>(0)
  const mood = useMood()
  const intensity = useIntensity()
  const { particlesEnabled, reducedMotion } = useSettings()

  useEffect(() => {
    if (!particlesEnabled || reducedMotion) {
      particlesRef.current = []
      return
    }
    const cfg = PARTICLE_CONFIGS[mood]
    const w = window.innerWidth, h = window.innerHeight
    particlesRef.current = Array.from({ length: cfg.count }, () => createParticle(cfg.type, w, h))
  }, [mood, particlesEnabled, reducedMotion])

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

    const cfg = PARTICLE_CONFIGS[mood]
    const color = MOOD_THEMES[mood].particleColor
    const scale = 0.4 + intensity * 0.6

    const draw = () => {
      const w = canvas.width, h = canvas.height
      ctx.clearRect(0, 0, w, h)

      if (!particlesEnabled || reducedMotion || intensity < 0.05) {
        rafRef.current = requestAnimationFrame(draw)
        return
      }

      particlesRef.current = particlesRef.current.filter(p => {
        const alive = updateParticle(p, Date.now())
        if (!alive) return false
        if (p.y > h+20 || p.y < -30 || p.x < -20 || p.x > w+20) return false

        ctx.globalAlpha = Math.max(0, p.alpha) * scale
        ctx.fillStyle = color

        if (cfg.type === 'rain') {
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p.x + p.vx*2, p.y + p.vy*2)
          ctx.strokeStyle = color
          ctx.lineWidth = p.size * 0.5
          ctx.globalAlpha = Math.max(0, p.alpha) * scale * 0.7
          ctx.stroke()
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, Math.max(0.5, p.size), 0, Math.PI*2)
          ctx.fill()
        }
        return true
      })

      // Replenish dead particles
      const target = Math.round(cfg.count * intensity)
      while (particlesRef.current.length < target) {
        particlesRef.current.push(createParticle(cfg.type, w, h))
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [mood, intensity, particlesEnabled, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 5 }}
      aria-hidden="true"
    />
  )
})
