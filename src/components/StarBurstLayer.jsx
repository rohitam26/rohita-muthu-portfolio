import { useEffect, useRef } from 'react'

// Lightweight astronomical particle burst & expanding shockwave overlay
// triggered when a navigation star is activated. Stops rAF immediately when idle.
export default function StarBurstLayer({ burst }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!burst) return undefined

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let rafId = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const palette = ['#ffffff', '#dfc399', burst.tint || '#dce8f8']
    const particleCount = window.innerWidth < 768 ? 16 : 24
    const particles = Array.from({ length: particleCount }, (_, i) => {
      const baseAngle = (i / particleCount) * Math.PI * 2
      const angle = baseAngle + (Math.random() - 0.5) * 0.35
      const speed = 0.75 + Math.random() * 1.95
      return {
        x: burst.x,
        y: burst.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 0.65 + Math.random() * 1.15,
        alpha: 0.65 + Math.random() * 0.35,
        color: palette[i % palette.length],
      }
    })

    const durationMs = 820
    const startTime = performance.now()

    const render = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / durationMs, 1)

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      // Brief luminous stellar ignition at the origin
      if (progress < 0.38) {
        const flashAlpha = (1 - progress / 0.38) * 0.8
        const flash = ctx.createRadialGradient(
          burst.x,
          burst.y,
          0,
          burst.x,
          burst.y,
          24,
        )
        flash.addColorStop(0, `rgba(255, 253, 248, ${flashAlpha})`)
        flash.addColorStop(0.45, `rgba(223, 195, 153, ${flashAlpha * 0.45})`)
        flash.addColorStop(1, 'rgba(2, 3, 6, 0)')
        ctx.fillStyle = flash
        ctx.beginPath()
        ctx.arc(burst.x, burst.y, 24, 0, Math.PI * 2)
        ctx.fill()
      }

      // Subtle expanding astronomical shockwave ring
      const shockEase = 1 - Math.pow(1 - progress, 2.5)
      const shockRadius = 6 + shockEase * 68
      const shockAlpha = Math.max(0, 0.55 * (1 - progress))
      if (shockAlpha > 0.01) {
        ctx.beginPath()
        ctx.arc(burst.x, burst.y, shockRadius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(223, 195, 153, ${shockAlpha})`
        ctx.lineWidth = Math.max(0.4, 1.3 * (1 - progress))
        ctx.stroke()
      }

      // Tiny drifting glowing starlight particles
      const fade = 1 - Math.pow(progress, 1.45)
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.955
        p.vy *= 0.955

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha * fade
        ctx.fill()
      }
      ctx.globalAlpha = 1

      if (progress < 1) {
        rafId = window.requestAnimationFrame(render)
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      }
    }

    rafId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    }
  }, [burst])

  return <canvas ref={canvasRef} className="star-burst-canvas" aria-hidden="true" />
}
