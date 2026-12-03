import { useEffect, useRef } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  r: number
}

const LINK = 140 // px: nodes closer than this are joined
const POINTER = 180 // px: radius in which the pointer pulls nodes and lights links

/**
 * Decorative hero background: drifting nodes joined by faint links, like a small
 * neural network, brighter near the pointer. Colours come from the theme tokens.
 * Draws one still frame under prefers-reduced-motion and pauses while off screen.
 */
export default function NeuralField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let nodes: Node[] = []
    let width = 0
    let height = 0
    let frame = 0
    let visible = true
    const pointer = { x: -9999, y: -9999 }
    let colors = { a: '#2dd4bf', b: '#818cf8' }

    const readColors = () => {
      const style = getComputedStyle(document.documentElement)
      colors = {
        a: style.getPropertyValue('--color-accent').trim() || colors.a,
        b: style.getPropertyValue('--color-accent-3').trim() || colors.b,
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(90, Math.max(28, (width * height) / 16000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1 + Math.random() * 1.6,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d > LINK) continue
          const near = Math.hypot((a.x + b.x) / 2 - pointer.x, (a.y + b.y) / 2 - pointer.y) < POINTER
          ctx.globalAlpha = (1 - d / LINK) * (near ? 0.55 : 0.18)
          ctx.strokeStyle = near ? colors.a : colors.b
          ctx.lineWidth = near ? 1.1 : 0.8
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
      for (const n of nodes) {
        const near = Math.hypot(n.x - pointer.x, n.y - pointer.y) < POINTER
        ctx.globalAlpha = near ? 0.95 : 0.55
        ctx.fillStyle = near ? colors.a : colors.b
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r + (near ? 0.8 : 0), 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const step = () => {
      for (const n of nodes) {
        const dx = pointer.x - n.x
        const dy = pointer.y - n.y
        const d = Math.hypot(dx, dy)
        if (d < POINTER && d > 1) {
          n.vx += (dx / d) * 0.012
          n.vy += (dy / d) * 0.012
        }
        n.vx *= 0.985
        n.vy *= 0.985
        const speed = Math.hypot(n.vx, n.vy)
        if (speed < 0.12) {
          n.vx += (Math.random() - 0.5) * 0.04
          n.vy += (Math.random() - 0.5) * 0.04
        }
        n.x += n.vx
        n.y += n.vy
        if (n.x < -10) n.x = width + 10
        if (n.x > width + 10) n.x = -10
        if (n.y < -10) n.y = height + 10
        if (n.y > height + 10) n.y = -10
      }
      draw()
      frame = visible ? requestAnimationFrame(step) : 0
    }

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
    }
    const onLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

    readColors()
    resize()
    draw()
    const theme = new MutationObserver(() => {
      readColors()
      draw()
    })
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const onResize = () => {
      resize()
      draw()
    }
    window.addEventListener('resize', onResize)

    let io: IntersectionObserver | undefined
    if (!reduce) {
      const host = canvas.parentElement ?? canvas
      host.addEventListener('pointermove', onPointer)
      host.addEventListener('pointerleave', onLeave)
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && document.visibilityState === 'visible'
        if (visible && !frame) frame = requestAnimationFrame(step)
      })
      io.observe(canvas)
    }

    return () => {
      cancelAnimationFrame(frame)
      io?.disconnect()
      theme.disconnect()
      window.removeEventListener('resize', onResize)
      const host = canvas.parentElement ?? canvas
      host.removeEventListener('pointermove', onPointer)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="neural-field pointer-events-none absolute inset-0 -z-[1] size-full" />
}
