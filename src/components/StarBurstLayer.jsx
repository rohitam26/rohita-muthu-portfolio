import { useEffect, useRef } from 'react'

// Telescope-inspired astronomical activation overlay:
// subtle energy trail from central identity -> star core flare ->
// concentric atmospheric shockwaves -> fine dispersing dust with micro-trails.
// Uses a pre-rendered flare sprite so the rAF loop performs zero per-frame allocations.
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
    let width = canvas.parentElement?.clientWidth || window.innerWidth
    let height = canvas.parentElement?.clientHeight || window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth
      height = canvas.parentElement?.clientHeight || window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    // Pre-render the radial stellar flare sprite once per burst
    const spriteSize = 80
    const flareSprite = document.createElement('canvas')
    flareSprite.width = spriteSize
    flareSprite.height = spriteSize
    const sCtx = flareSprite.getContext('2d')
    if (sCtx) {
      const half = spriteSize / 2
      const flareGrad = sCtx.createRadialGradient(half, half, 0, half, half, half)
      flareGrad.addColorStop(0, 'rgba(255, 252, 245, 0.92)')
      flareGrad.addColorStop(0.32, 'rgba(223, 195, 153, 0.42)')
      flareGrad.addColorStop(0.68, 'rgba(176, 206, 242, 0.14)')
      flareGrad.addColorStop(1, 'rgba(2, 3, 6, 0)')
      sCtx.fillStyle = flareGrad
      sCtx.fillRect(0, 0, spriteSize, spriteSize)
    }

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
        cosSpin: Math.cos((Math.random() - 0.5) * 0.014),
        sinSpin: Math.sin((Math.random() - 0.5) * 0.014),
        radius: 0.45 + Math.random() * 1.1,
        alpha: 0.45 + Math.random() * 0.5,
        drag: 0.955 + Math.random() * 0.015,
        color: palette[i % palette.length],
      }
    })

    const hasTrailOrigin =
      typeof burst.originX === 'number' && typeof burst.originY === 'number'
    const trailDx = hasTrailOrigin ? burst.x - burst.originX : 0
    const trailDy = hasTrailOrigin ? burst.y - burst.originY : 0

    const durationMs = 1050
    const startTime = performance.now()

    const render = (now) => {
      const elapsed = Math.max(0, now - startTime)
      const t = Math.min(elapsed / durationMs, 1)

      ctx.clearRect(0, 0, width, height)

      // 1. Subtle light trail gliding from central portrait toward clicked star
      if (hasTrailOrigin && t < 0.55) {
        const trailProgress = t / 0.55
        const head = Math.min(1, trailProgress * 1.25)
        const tail = Math.max(0, head - 0.42)
        const tipStart = Math.max(tail, head - 0.14)
        const trailAlpha = Math.sin(trailProgress * Math.PI) * 0.42

        if (trailAlpha > 0.01) {
          ctx.beginPath()
          ctx.moveTo(burst.originX + trailDx * tail, burst.originY + trailDy * tail)
          ctx.lineTo(burst.originX + trailDx * head, burst.originY + trailDy * head)
          ctx.strokeStyle = '#dfc399'
          ctx.globalAlpha = trailAlpha * 0.55
          ctx.lineWidth = 1
          ctx.stroke()

          ctx.beginPath()
          ctx.moveTo(
            burst.originX + trailDx * tipStart,
            burst.originY + trailDy * tipStart,
          )
          ctx.lineTo(burst.originX + trailDx * head, burst.originY + trailDy * head)
          ctx.strokeStyle = '#fffaf0'
          ctx.globalAlpha = trailAlpha
          ctx.lineWidth = 1.25
          ctx.stroke()
          ctx.globalAlpha = 1
        }
      }

      // 2. Smooth stellar core flare using cached offscreen sprite
      if (t < 0.5) {
        const flareT = t / 0.5
        const flareStrength = Math.sin(Math.pow(flareT, 0.7) * Math.PI)
        const flareRadius = 18 + flareStrength * 18
        ctx.globalAlpha = flareStrength
        ctx.drawImage(
          flareSprite,
          burst.x - flareRadius,
          burst.y - flareRadius,
          flareRadius * 2,
          flareRadius * 2,
        )
        ctx.globalAlpha = 1
      }

      // 3. Soft concentric atmospheric shockwaves
      const primaryEase = 1 - Math.pow(1 - t, 2.7)
      const primaryRadius = Math.max(1, 5 + primaryEase * 76)
      const primaryAlpha = Math.max(0, 0.44 * Math.pow(1 - t, 1.35))
      if (primaryAlpha > 0.01) {
        ctx.beginPath()
        ctx.arc(burst.x, burst.y, primaryRadius, 0, Math.PI * 2)
        ctx.strokeStyle = '#dfc399'
        ctx.globalAlpha = primaryAlpha
        ctx.lineWidth = Math.max(0.35, 1.2 * (1 - t))
        ctx.stroke()
      }

      if (t > 0.08) {
        const secT = (t - 0.08) / 0.92
        const secEase = 1 - Math.pow(1 - secT, 2.4)
        const secRadius = Math.max(1, 4 + secEase * 52)
        const secAlpha = Math.max(0, 0.24 * Math.pow(1 - secT, 1.5))
        if (secAlpha > 0.01) {
          ctx.beginPath()
          ctx.arc(burst.x, burst.y, secRadius, 0, Math.PI * 2)
          ctx.strokeStyle = '#b8d4f4'
          ctx.globalAlpha = secAlpha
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

        const nextVx = p.vx * p.cosSpin - p.vy * p.sinSpin
        const nextVy = p.vx * p.sinSpin + p.vy * p.cosSpin
        p.vx = nextVx * p.drag
        p.vy = nextVy * p.drag
        p.x += p.vx
        p.y += p.vy

        const alpha = p.alpha * dustFade
        if (alpha <= 0.01) continue

        ctx.beginPath()
        ctx.moveTo(p.prevX, p.prevY)
        ctx.lineTo(p.x, p.y)
        ctx.strokeStyle = p.color
        ctx.globalAlpha = alpha * 0.45
        ctx.lineWidth = p.radius * 1.1
        ctx.stroke()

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
