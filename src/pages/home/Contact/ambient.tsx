import { useRef, useEffect } from 'react'
import { prefersReducedMotion } from '../../../lib/motion'

const ORBS = [
  { x: 0.0, y: 0.0, r: 350, a: 0.22, xA: 60, yA: -40, xD: 10, yD: 7 },
  { x: 1.0, y: 1.0, r: 300, a: 0.18, xA: -50, yA: 50, xD: 13, yD: 9 },
  { x: 0.9, y: 0.33, r: 128, a: 0.28, xA: 35, yA: -30, xD: 8, yD: 12 },
  { x: 0.08, y: 0.66, r: 96, a: 0.24, xA: -40, yA: 45, xD: 11, yD: 8 }
]

export const AmbientCanvas = ({
  containerRef
}: {
  containerRef: React.RefObject<HTMLElement | null>
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = prefersReducedMotion()
    const goldRgb = getComputedStyle(document.documentElement).getPropertyValue('--color-gold-light-rgb').trim() || '201, 170, 101'
    let animId = 0
    let running = false
    let last = 0
    let t = 0

    const draw = (dt: number) => {
      t += dt
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      ORBS.forEach((o) => {
        const ox = o.x * w + Math.sin(t / o.xD) * o.xA
        const oy = o.y * h + Math.sin(t / o.yD) * o.yA
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, o.r)
        g.addColorStop(0, `rgba(${goldRgb},${o.a})`)
        g.addColorStop(0.45, `rgba(${goldRgb},0.03)`)
        g.addColorStop(1, 'transparent')
        ctx.beginPath()
        ctx.arc(ox, oy, o.r, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.fill()
      })
    }

    const frame = (now: number) => {
      draw(Math.min((now - last) / 1000, 0.05))
      last = now
      animId = requestAnimationFrame(frame)
    }

    const start = () => {
      if (running || reduced) return
      running = true
      last = performance.now()
      animId = requestAnimationFrame(frame)
    }

    const stop = () => {
      running = false
      cancelAnimationFrame(animId)
    }

    const resize = () => {
      canvas.width = container.offsetWidth
      canvas.height = container.offsetHeight
      if (!running) draw(0)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 }
    )
    io.observe(container)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
    }
  }, [containerRef])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-[-1] block"
    />
  )
}
