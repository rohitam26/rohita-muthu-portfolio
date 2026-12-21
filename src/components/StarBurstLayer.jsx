import { useEffect, useRef } from 'react'

// Telescope-inspired astronomical activation overlay:
// subtle energy trail from central identity -> star core flare ->
// concentric atmospheric shockwaves -> fine dispersing dust with micro-trails.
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
    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const isMobile = width < 768
    const particleCount = isMobile ? 16 : 28
    const palette = ['#ffffff', '#f5e4c3', '#dfc399', burst.tint || '#cddff5']

    const particles = Array.from({ length: particleCount }, (_, i) => {
      const baseAngle = (i / particleCount) * Math.PI * 2
      const angle = baseAngle + (Math.random() - 0.5) * 0.42
      const speed = 0.55 + Math.pow(Math.random(), 0.85) * 1.95
      return {
        x: burst.x,
        y: burst.y,
        prevX: burst.x,
        prevY: burst.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        spin: (Math.random() - 0.5) * 0.014,
        radius: 0.45 + Math.random() * 1.1,
        alpha: 0.45 + Math.random() * 0.5,
        drag: 0.955 + Math.random() * 0.015,
        color: palette[i % palette.length],
      }
    })

    const durationMs = 1050
    const startTime = performance.now()

    const render = (now) => {
      const elapsed = now - startTime
      const t = Math.min(elapsed / durationMs, 1)

      ctx.clearRect(0, 0, width, height)

      // 1. Subtle light trail gliding from central portrait toward clicked star
      if (
        typeof burst.originX === 'number' &&
        typeof burst.originY === 'number' &&
        t < 0.55
      ) {
        const trailProgress = t / 0.55
        const head = Math.min(1, trailProgress * 1.25)
        const tail = Math.max(0, head - 0.42)
        const trailAlpha = Math.sin(trailProgress * Math.PI) * 0.42

        if (trailAlpha > 0.01) {
          const sx = burst.originX + (burst.x - burst.originX) * tail
          const sy = burst.originY + (burst.y - burst.originY) * tail
          const ex = burst.originX + (burst.x - burst.originX) * head
          const ey = burst.originY + (burst.y - burst.originY) * head

          const grad = ctx.createLinearGradient(sx, sy, ex, ey)
          grad.addColorStop(0, 'rgba(223, 195, 153, 0)')
          grad.addColorStop(0.65, `rgba(223, 195, 153, ${trailAlpha * 0.7})`)
          grad.addColorStop(1, `rgba(255, 250, 240, ${trailAlpha})`)

          ctx.beginPath()
          ctx.moveTo(sx, sy)
          ctx.lineTo(ex, ey)
          ctx.strokeStyle = grad
          ctx.lineWidth = 1.15
          ctx.stroke()
        }
      }

      // 2. Smooth stellar core flare (peaks early, fades organically)
      if (t < 0.5) {
        const flareT = t / 0.5
        const flareStrength = Math.sin(Math.pow(flareT, 0.7) * Math.PI)
        const flareRadius = 18 + flareStrength * 16
        const flare = ctx.createRadialGradient(
          burst.x,
          burst.y,
          0,
          burst.x,
          burst.y,
          flareRadius,
        )
        flare.addColorStop(0, `rgba(255, 252, 245, ${0.85 * flareStrength})`)
        flare.addColorStop(0.35, `rgba(223, 195, 153, ${0.38 * flareStrength})`)
        flare.addColorStop(0.7, `rgba(176, 206, 242, ${0.14 * flareStrength})`)
        flare.addColorStop(1, 'rgba(2, 3, 6, 0)')

        ctx.fillStyle = flare
        ctx.beginPath()
        ctx.arc(burst.x, burst.y, flareRadius, 0, Math.PI * 2)
        ctx.fill()
      }

      // 3. Soft concentric atmospheric shockwaves
      const primaryEase = 1 - Math.pow(1 - t, 2.7)
      const primaryRadius = 5 + primaryEase * 76
      const primaryAlpha = Math.max(0, 0.44 * Math.pow(1 - t, 1.35))
      if (primaryAlpha > 0.01) {
        ctx.beginPath()
        ctx.arc(burst.x, burst.y, primaryRadius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(223, 195, 153, ${primaryAlpha})`
        ctx.lineWidth = Math.max(0.35, 1.2 * (1 - t))
        ctx.stroke()
      }

      if (t > 0.08) {
        const secT = (t - 0.08) / 0.92
        const secEase = 1 - Math.pow(1 - secT, 2.4)
        const secRadius = 4 + secEase * 52
        const secAlpha = Math.max(0, 0.24 * Math.pow(1 - secT, 1.5))
        if (secAlpha > 0.01) {
          ctx.beginPath()
          ctx.arc(burst.x, burst.y, secRadius, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(184, 212, 244, ${secAlpha})`
          ctx.lineWidth = 0.65
          ctx.stroke()
        }
      }

      // 4. Fine stellar dust & dispersing particles with soft micro-trails
      const dustFade = Math.pow(1 - t, 1.55)
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        p.prevX = p.x
        p.prevY = p.y

        // Gentle tangential curve for natural cosmic drift
        const nextVx = p.vx * Math.cos(p.spin) - p.vy * Math.sin(p.spin)
        const nextVy = p.vx * Math.sin(p.spin) + p.vy * Math.cos(p.spin)
        p.vx = nextVx * p.drag
        p.vy = nextVy * p.drag
        p.x += p.vx
        p.y += p.vy

        const alpha = p.alpha * dustFade
        if (alpha <= 0.01) continue

        // Faint particle motion trail
        ctx.beginPath()
        ctx.moveTo(p.prevX, p.prevY)
        ctx.lineTo(p.x, p.y)
        ctx.strokeStyle = p.color
        ctx.globalAlpha = alpha * 0.45
        ctx.lineWidth = p.radius * 1.1
        ctx.stroke()

        // Luminous particle point
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = alpha
        ctx.fill()
      }
      ctx.globalAlpha = 1

      if (t < 1) {
        rafId = window.requestAnimationFrame(render)
      } else {
        ctx.clearRect(0, 0, width, height)
      }
    }

    rafId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      ctx.clearRect(0, 0, width, height)
    }
  }, [burst])

  return <canvas ref={canvasRef} className="star-burst-canvas" aria-hidden="true" />
}
