import { useEffect, useRef, useState } from 'react'

const SEQUENCE_DURATION_MS = 5000
const REDUCED_DURATION_MS = 1000

function prefersReducedMotionQuery() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

// Cinematic Big Bang opening sequence (text-free):
// 1. Complete darkness -> 2. Tiny point of intense light ->
// 3. Gradual energy buildup -> 4. Realistic expansion revealing cosmic light,
//    nebulae, distant galaxies & spectral stars -> 5. Smooth transition into universe.
export default function BigBangIntro({ onComplete }) {
  const canvasRef = useRef(null)
  const [settling, setSettling] = useState(false)
  const completedRef = useRef(false)

  useEffect(() => {
    const prefersReducedMotion = prefersReducedMotionQuery()

    const finish = () => {
      if (completedRef.current) return
      completedRef.current = true
      onComplete()
    }

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0

    const isMobile = window.innerWidth < 768
    const starCount = isMobile ? 260 : 680
    const spectralPalette = ['#a8c5f8', '#cadcf5', '#f1f5f9', '#fff4de', '#f2d0a4']

    // Subtle energy filaments converging into the singularity before expansion
    const buildupFilaments = Array.from({ length: isMobile ? 36 : 72 }, (_, idx) => ({
      angle: (idx / (isMobile ? 36 : 72)) * Math.PI * 2 + Math.random() * 0.25,
      startDist: 45 + Math.random() * 140,
      size: 0.7 + Math.random() * 1.2,
      speed: 0.75 + Math.random() * 0.5,
      color: idx % 3 === 0 ? '#cadcf5' : '#f5e4c8',
    }))

    // Multi-depth spectral stars emerging with the Big Bang expansion
    const stars = Array.from({ length: starCount }, () => {
      const angle = Math.random() * Math.PI * 2
      const dist = 0.05 + Math.pow(Math.random(), 0.74) * 0.95
      return {
        angle,
        dist,
        depth: 0.22 + Math.random() * 0.88,
        radius: 0.32 + Math.pow(Math.random(), 2.2) * 1.35,
        revealAt: 0.33 + dist * 0.4,
        maxAlpha: 0.2 + Math.random() * 0.75,
        color: spectralPalette[Math.floor(Math.random() * spectralPalette.length)],
      }
    })

    // Distant galaxies unveiled as cosmic light expands
    const galaxies = [
      { nx: -0.25, ny: -0.22, rx: isMobile ? 26 : 46, ry: isMobile ? 13 : 22, rot: -0.46, revealAt: 0.46, alpha: 0.3 },
      { nx: 0.28, ny: -0.15, rx: isMobile ? 22 : 38, ry: isMobile ? 11 : 18, rot: 0.58, revealAt: 0.52, alpha: 0.26 },
      { nx: -0.21, ny: 0.25, rx: isMobile ? 20 : 34, ry: isMobile ? 12 : 20, rot: 0.28, revealAt: 0.56, alpha: 0.24 },
      { nx: 0.24, ny: 0.27, rx: isMobile ? 18 : 28, ry: isMobile ? 11 : 17, rot: -0.72, revealAt: 0.6, alpha: 0.22 },
    ]

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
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

    if (prefersReducedMotion) {
      // Static astronomical reveal without kinetic expansion
      ctx.fillStyle = '#020306'
      ctx.fillRect(0, 0, width, height)
      const cx = width * 0.5
      const cy = height * 0.5
      const maxRadius = Math.hypot(width, height) * 0.55

      const nebula = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxRadius)
      nebula.addColorStop(0, 'rgba(232, 206, 170, 0.16)')
      nebula.addColorStop(0.4, 'rgba(54, 80, 122, 0.14)')
      nebula.addColorStop(1, 'rgba(2, 3, 6, 0)')
      ctx.fillStyle = nebula
      ctx.fillRect(0, 0, width, height)

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i]
        const sx = cx + Math.cos(s.angle) * s.dist * maxRadius
        const sy = cy + Math.sin(s.angle) * s.dist * maxRadius
        ctx.beginPath()
        ctx.arc(sx, sy, s.radius, 0, Math.PI * 2)
        ctx.fillStyle = s.color
        ctx.globalAlpha = s.maxAlpha
        ctx.fill()
      }
      ctx.globalAlpha = 1

      const settleTimer = window.setTimeout(() => setSettling(true), 450)
      const doneTimer = window.setTimeout(finish, REDUCED_DURATION_MS)
      return () => {
        window.clearTimeout(settleTimer)
        window.clearTimeout(doneTimer)
        window.removeEventListener('resize', resize)
      }
    }

    const startTime = performance.now()
    let settlingTriggered = false

    const render = (now) => {
      const elapsed = now - startTime
      const t = Math.min(elapsed / SEQUENCE_DURATION_MS, 1)

      if (!settlingTriggered && elapsed > SEQUENCE_DURATION_MS - 850) {
        settlingTriggered = true
        setSettling(true)
      }

      // 1. Begin in complete darkness
      ctx.fillStyle = '#020306'
      ctx.fillRect(0, 0, width, height)

      const cx = width * 0.5
      const cy = height * 0.5
      const maxRadius = Math.hypot(width, height) * 0.62

      // 2 & 3. Tiny point of intense light appears & energy builds gradually (0.06 -> 0.34)
      if (t > 0.05 && t < 0.38) {
        const buildup = Math.min(1, Math.max(0, (t - 0.05) / 0.27))
        const easeBuild = buildup * buildup * (3 - 2 * buildup)
        const fadeCore = t > 0.32 ? Math.max(0, 1 - (t - 0.32) / 0.06) : 1

        // Subtle converging energy particles building around the singularity
        for (let i = 0; i < buildupFilaments.length; i += 1) {
          const f = buildupFilaments[i]
          const r = f.startDist * (1 - easeBuild * 0.92)
          const theta = f.angle + easeBuild * 1.4 * f.speed
          const fx = cx + Math.cos(theta) * r
          const fy = cy + Math.sin(theta) * r

          ctx.beginPath()
          ctx.arc(fx, fy, f.size, 0, Math.PI * 2)
          ctx.fillStyle = f.color
          ctx.globalAlpha = (0.12 + easeBuild * 0.58) * fadeCore
          ctx.fill()
        }
        ctx.globalAlpha = 1

        const auraRadius = 10 + easeBuild * 64
        const aura = ctx.createRadialGradient(cx, cy, 0, cx, cy, auraRadius)
        aura.addColorStop(0, `rgba(255, 252, 244, ${0.98 * fadeCore})`)
        aura.addColorStop(0.28, `rgba(232, 202, 156, ${0.52 * fadeCore})`)
        aura.addColorStop(0.62, `rgba(92, 126, 174, ${0.18 * fadeCore})`)
        aura.addColorStop(1, 'rgba(2, 3, 6, 0)')
        ctx.fillStyle = aura
        ctx.beginPath()
        ctx.arc(cx, cy, auraRadius, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.arc(cx, cy, 1.4 + easeBuild * 3.8, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 253, 248, ${fadeCore})`
        ctx.fill()
      }

      // 4. Cinematic Big Bang expansion revealing cosmic light, nebulae, galaxies & stars
      const expandRaw = Math.max(0, (t - 0.3) / 0.7)
      const expandEase = 1 - Math.pow(1 - expandRaw, 2.4)

      if (expandRaw > 0) {
        const waveRadius = 18 + expandEase * maxRadius
        const waveFade = Math.max(0, 1 - expandRaw * 0.74)

        // Expanding primordial cosmic light & subtle nebula formations
        const expansionGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, waveRadius)
        expansionGlow.addColorStop(0, `rgba(255, 246, 228, ${0.32 * waveFade})`)
        expansionGlow.addColorStop(0.24, `rgba(182, 144, 102, ${0.16 * waveFade})`)
        expansionGlow.addColorStop(0.54, `rgba(54, 82, 126, ${0.15 * waveFade})`)
        expansionGlow.addColorStop(0.82, `rgba(22, 34, 60, ${0.08 * waveFade})`)
        expansionGlow.addColorStop(1, 'rgba(2, 3, 6, 0)')
        ctx.fillStyle = expansionGlow
        ctx.fillRect(0, 0, width, height)

        // Subtle expanding shockfront arc
        const shockAlpha = Math.max(0, 0.42 * (1 - expandRaw * 1.15))
        if (shockAlpha > 0.01) {
          ctx.beginPath()
          ctx.arc(cx, cy, waveRadius * 0.78, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(228, 210, 182, ${shockAlpha})`
          ctx.lineWidth = 1.4
          ctx.stroke()
        }

        // Emerging distant nebulae clouds off-axis
        const nebulaReveal = Math.min(1, expandRaw / 0.55)
        const offAxisNebulae = [
          { x: cx - width * 0.24, y: cy - height * 0.18, r: maxRadius * 0.45, color: `rgba(48, 74, 114, ${0.16 * nebulaReveal})` },
          { x: cx + width * 0.26, y: cy + height * 0.16, r: maxRadius * 0.42, color: `rgba(128, 86, 56, ${0.12 * nebulaReveal})` },
        ]
        for (let i = 0; i < offAxisNebulae.length; i += 1) {
          const n = offAxisNebulae[i]
          const ng = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r)
          ng.addColorStop(0, n.color)
          ng.addColorStop(1, 'rgba(2, 3, 6, 0)')
          ctx.fillStyle = ng
          ctx.fillRect(0, 0, width, height)
        }

        // Emerging distant galaxies
        for (let i = 0; i < galaxies.length; i += 1) {
          const g = galaxies[i]
          const gVis = Math.min(1, Math.max(0, (t - g.revealAt) / 0.26))
          if (gVis <= 0.01) continue

          const gx = cx + g.nx * width
          const gy = cy + g.ny * height
          ctx.save()
          ctx.translate(gx, gy)
          ctx.rotate(g.rot)
          ctx.scale(1, g.ry / g.rx)

          const galGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, g.rx)
          galGrad.addColorStop(0, `rgba(255, 244, 224, ${g.alpha * gVis})`)
          galGrad.addColorStop(0.35, `rgba(180, 204, 236, ${g.alpha * 0.48 * gVis})`)
          galGrad.addColorStop(1, 'rgba(2, 3, 6, 0)')
          ctx.fillStyle = galGrad
          ctx.beginPath()
          ctx.arc(0, 0, g.rx, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }

        // Emerging spectral stars expanding in depth
        for (let i = 0; i < stars.length; i += 1) {
          const s = stars[i]
          const vis = Math.min(1, Math.max(0, (t - s.revealAt) / 0.24))
          if (vis <= 0.01) continue

          const r = s.dist * maxRadius * (0.76 + expandEase * 0.26 * s.depth)
          const sx = cx + Math.cos(s.angle) * r
          const sy = cy + Math.sin(s.angle) * r
          if (sx < -4 || sx > width + 4 || sy < -4 || sy > height + 4) continue

          ctx.beginPath()
          ctx.arc(sx, sy, s.radius, 0, Math.PI * 2)
          ctx.fillStyle = s.color
          ctx.globalAlpha = s.maxAlpha * vis
          ctx.fill()
        }
        ctx.globalAlpha = 1
      }

      if (elapsed < SEQUENCE_DURATION_MS) {
        rafId = window.requestAnimationFrame(render)
      } else {
        finish()
      }
    }

    rafId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [onComplete])

  return (
    <div
      className={`big-bang-overlay ${settling ? 'is-settling' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Big Bang opening sequence"
    >
      <canvas ref={canvasRef} className="big-bang-canvas" aria-hidden="true" />

      <button
        type="button"
        className="skip-sequence-btn"
        onClick={onComplete}
      >
        Skip Intro
      </button>
    </div>
  )
}
