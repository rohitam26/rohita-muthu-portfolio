import { useEffect, useRef } from 'react'

// Deterministic pseudo-random generator so distant galaxies and dust formations
// remain spatially consistent across frames without pattern repetition.
function createRng(seed) {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

// NASA / JWST-inspired astronomical environment:
// offscreen pre-rendered deep-field backdrop (nebula dust clouds, dark lanes,
// spiral & elliptical galaxies) + multi-depth blackbody starfield + parallax slew.
export default function CosmicCanvas({ focusTarget = null, isPaused = false }) {
  const canvasRef = useRef(null)
  const focusRef = useRef(focusTarget)
  const pausedRef = useRef(isPaused)
  const syncLoopRef = useRef(null)

  useEffect(() => {
    focusRef.current = focusTarget
  }, [focusTarget])

  useEffect(() => {
    pausedRef.current = isPaused
    syncLoopRef.current?.()
  }, [isPaused])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0

    // Offscreen canvas holds static deep-field nebulae & distant galaxies for 60fps performance
    const backdropCanvas = document.createElement('canvas')
    const bCtx = backdropCanvas.getContext('2d')

    const camera = {
      targetPanX: 0,
      targetPanY: 0,
      panX: 0,
      panY: 0,
      focusPanX: 0,
      focusPanY: 0,
      zoom: 1,
    }

    let stars = []
    let brightStars = []

    // Realistic stellar blackbody temperatures (O/B -> M)
    const spectralColors = [
      '#a8c5f8', // O/B blue-white
      '#cadcf5', // A pale blue-white
      '#f1f5f9', // F white
      '#fff4de', // G solar ivory
      '#f2d0a4', // K warm amber
      '#e2a984', // M faint copper
    ]

    const drawEllipticalGalaxy = (targetCtx, gx, gy, rx, ry, angle, alpha) => {
      targetCtx.save()
      targetCtx.translate(gx, gy)
      targetCtx.rotate(angle)
      targetCtx.scale(1, ry / Math.max(rx, 1))

      const grad = targetCtx.createRadialGradient(0, 0, 0, 0, 0, rx)
      grad.addColorStop(0, `rgba(255, 244, 224, ${alpha * 1.1})`)
      grad.addColorStop(0.22, `rgba(229, 203, 166, ${alpha * 0.58})`)
      grad.addColorStop(0.55, `rgba(128, 146, 178, ${alpha * 0.22})`)
      grad.addColorStop(1, 'rgba(2, 3, 6, 0)')

      targetCtx.fillStyle = grad
      targetCtx.beginPath()
      targetCtx.arc(0, 0, rx, 0, Math.PI * 2)
      targetCtx.fill()
      targetCtx.restore()
    }

    const drawSpiralGalaxy = (targetCtx, gx, gy, radius, tilt, rotation, alpha, rng) => {
      targetCtx.save()
      targetCtx.translate(gx, gy)
      targetCtx.rotate(rotation)
      targetCtx.scale(1, tilt)

      // Galactic bulge
      const bulge = targetCtx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.45)
      bulge.addColorStop(0, `rgba(255, 245, 228, ${alpha * 1.2})`)
      bulge.addColorStop(0.35, `rgba(224, 195, 152, ${alpha * 0.55})`)
      bulge.addColorStop(1, 'rgba(2, 3, 6, 0)')
      targetCtx.fillStyle = bulge
      targetCtx.beginPath()
      targetCtx.arc(0, 0, radius * 0.45, 0, Math.PI * 2)
      targetCtx.fill()

      // Logarithmic spiral arms made of soft stellar dust knots
      const arms = 2
      const steps = 68
      for (let arm = 0; arm < arms; arm += 1) {
        const baseAngle = arm * Math.PI
        for (let step = 4; step < steps; step += 1) {
          const frac = step / steps
          const theta = baseAngle + frac * 3.1
          const r = radius * (0.12 + frac * 0.88)
          const jitter = (rng() - 0.5) * radius * 0.14 * frac
          const px = Math.cos(theta) * (r + jitter)
          const py = Math.sin(theta) * (r + jitter)
          const knotSize = (1.6 + rng() * 4.5) * (1 - frac * 0.55)

          const knotGrad = targetCtx.createRadialGradient(px, py, 0, px, py, knotSize)
          const knotColor =
            rng() > 0.35
              ? `rgba(176, 204, 242, ${alpha * (1 - frac * 0.72) * 0.42})`
              : `rgba(236, 210, 174, ${alpha * (1 - frac * 0.72) * 0.38})`
          knotGrad.addColorStop(0, knotColor)
          knotGrad.addColorStop(1, 'rgba(2, 3, 6, 0)')
          targetCtx.fillStyle = knotGrad
          targetCtx.beginPath()
          targetCtx.arc(px, py, knotSize, 0, Math.PI * 2)
          targetCtx.fill()
        }
      }

      targetCtx.restore()
    }

    const paintBackdrop = () => {
      if (!bCtx) return
      const margin = 120
      const bw = width + margin * 2
      const bh = height + margin * 2
      backdropCanvas.width = Math.floor(bw * dpr)
      backdropCanvas.height = Math.floor(bh * dpr)
      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const rng = createRng(42081)

      // Deep space gradient
      const bg = bCtx.createRadialGradient(
        bw * 0.52,
        bh * 0.46,
        0,
        bw * 0.5,
        bh * 0.5,
        Math.max(bw, bh) * 0.85,
      )
      bg.addColorStop(0, '#090e1a')
      bg.addColorStop(0.45, '#040710')
      bg.addColorStop(1, '#020306')
      bCtx.fillStyle = bg
      bCtx.fillRect(0, 0, bw, bh)

      // Diagonal interstellar dust & faint nebula band (non-uniform organic wisps)
      const dustPatches = [
        { x: 0.2, y: 0.28, r: 0.36, color: 'rgba(38, 60, 96, 0.17)' },
        { x: 0.34, y: 0.42, r: 0.3, color: 'rgba(118, 82, 52, 0.11)' },
        { x: 0.68, y: 0.32, r: 0.34, color: 'rgba(46, 66, 102, 0.15)' },
        { x: 0.78, y: 0.65, r: 0.38, color: 'rgba(104, 70, 48, 0.12)' },
        { x: 0.56, y: 0.74, r: 0.28, color: 'rgba(78, 48, 62, 0.09)' },
        { x: 0.16, y: 0.76, r: 0.3, color: 'rgba(32, 48, 82, 0.14)' },
      ]

      for (let i = 0; i < dustPatches.length; i += 1) {
        const p = dustPatches[i]
        const px = p.x * bw
        const py = p.y * bh
        const pr = p.r * Math.max(bw, bh)
        const g = bCtx.createRadialGradient(px, py, 0, px, py, pr)
        g.addColorStop(0, p.color)
        g.addColorStop(0.55, p.color.replace(/[\d.]+\)$/, '0.03)'))
        g.addColorStop(1, 'rgba(2, 3, 6, 0)')
        bCtx.fillStyle = g
        bCtx.fillRect(0, 0, bw, bh)
      }

      // Organic micro-wisps & dark molecular absorption lanes
      for (let i = 0; i < 24; i += 1) {
        const wx = (0.1 + rng() * 0.8) * bw
        const wy = (0.1 + rng() * 0.8) * bh
        const wr = (0.08 + rng() * 0.16) * Math.min(bw, bh)
        const isDarkLane = rng() > 0.62
        const wg = bCtx.createRadialGradient(wx, wy, 0, wx, wy, wr)
        if (isDarkLane) {
          wg.addColorStop(0, 'rgba(2, 3, 6, 0.38)')
        } else if (rng() > 0.5) {
          wg.addColorStop(0, 'rgba(138, 98, 66, 0.06)')
        } else {
          wg.addColorStop(0, 'rgba(64, 92, 134, 0.07)')
        }
        wg.addColorStop(1, 'rgba(2, 3, 6, 0)')
        bCtx.fillStyle = wg
        bCtx.beginPath()
        bCtx.arc(wx, wy, wr, 0, Math.PI * 2)
        bCtx.fill()
      }

      // Distant Spiral & Elliptical Galaxies positioned across deep space
      const isMobile = width < 768
      drawSpiralGalaxy(
        bCtx,
        bw * 0.24,
        bh * 0.26,
        isMobile ? 42 : 70,
        0.52,
        -0.48,
        0.34,
        rng,
      )
      drawSpiralGalaxy(
        bCtx,
        bw * 0.78,
        bh * 0.36,
        isMobile ? 34 : 56,
        0.44,
        0.64,
        0.28,
        rng,
      )
      drawSpiralGalaxy(
        bCtx,
        bw * 0.31,
        bh * 0.77,
        isMobile ? 30 : 48,
        0.62,
        0.25,
        0.24,
        rng,
      )
      drawEllipticalGalaxy(bCtx, bw * 0.68, bh * 0.22, 28, 17, 0.4, 0.26)
      drawEllipticalGalaxy(bCtx, bw * 0.16, bh * 0.62, 22, 14, -0.7, 0.22)
      drawEllipticalGalaxy(bCtx, bw * 0.84, bh * 0.78, 32, 19, 0.9, 0.25)
    }

    const buildStars = () => {
      const rng = createRng(918273)
      const isMobile = width < 768
      const totalStars = isMobile ? 440 : 1280
      const spikeCount = isMobile ? 4 : 9

      // Create subtle stellar cluster centers so stars aren't uniformly gridded
      const clusterCenters = Array.from({ length: 5 }, () => ({
        x: (0.12 + rng() * 0.76) * width,
        y: (0.12 + rng() * 0.76) * height,
      }))

      stars = Array.from({ length: totalStars }, (_, idx) => {
        const useCluster = idx % 3 === 0
        let x
        let y
        if (useCluster) {
          const c = clusterCenters[idx % clusterCenters.length]
          const angle = rng() * Math.PI * 2
          const dist = Math.pow(rng(), 0.9) * Math.min(width, height) * 0.28
          x = (c.x + Math.cos(angle) * dist + width) % width
          y = (c.y + Math.sin(angle) * dist + height) % height
        } else {
          x = rng() * width
          y = rng() * height
        }

        const depthRoll = rng()
        const depth = depthRoll < 0.64 ? 0.18 : depthRoll < 0.9 ? 0.48 : 0.92
        const luminosity = Math.pow(rng(), 2.2)

        return {
          x,
          y,
          depth,
          radius: 0.32 + luminosity * (depth > 0.7 ? 1.45 : 0.85),
          baseAlpha: 0.16 + luminosity * 0.75,
          twinkleSpeed: 0.35 + rng() * 1.1,
          phase: rng() * Math.PI * 2,
          color: spectralColors[Math.floor(rng() * spectralColors.length)],
        }
      })

      // Selected bright foreground field stars with subtle diffraction spikes
      brightStars = Array.from({ length: spikeCount }, () => ({
        x: (0.08 + rng() * 0.84) * width,
        y: (0.08 + rng() * 0.84) * height,
        depth: 0.88 + rng() * 0.22,
        radius: 1.35 + rng() * 0.85,
        spikeLen: 10 + rng() * 11,
        alpha: 0.42 + rng() * 0.36,
        color: rng() > 0.42 ? '#dce8f8' : '#f5e4c8',
      }))
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      paintBackdrop()
      buildStars()
    }

    const handlePointerMove = (event) => {
      if (typeof event.clientX !== 'number' || typeof event.clientY !== 'number') return
      camera.targetPanX = (event.clientX / Math.max(width, 1) - 0.5) * 2
      camera.targetPanY = (event.clientY / Math.max(height, 1) - 0.5) * 2
    }

    const handlePointerLeave = () => {
      camera.targetPanX = 0
      camera.targetPanY = 0
    }

    const drawDiffractionStar = (x, y, radius, spikeLen, alpha, color) => {
      const halo = ctx.createRadialGradient(x, y, 0, x, y, spikeLen * 0.8)
      halo.addColorStop(0, `rgba(255, 252, 246, ${alpha * 0.5})`)
      halo.addColorStop(0.35, `rgba(202, 220, 245, ${alpha * 0.14})`)
      halo.addColorStop(1, 'rgba(2, 3, 6, 0)')
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(x, y, spikeLen * 0.8, 0, Math.PI * 2)
      ctx.fill()

      ctx.save()
      ctx.translate(x, y)
      ctx.strokeStyle = color
      ctx.lineWidth = 0.6
      ctx.globalAlpha = alpha * 0.52

      for (let i = 0; i < 3; i += 1) {
        const angle = (i * Math.PI) / 3 + Math.PI / 6
        const dx = Math.cos(angle) * spikeLen
        const dy = Math.sin(angle) * spikeLen
        ctx.beginPath()
        ctx.moveTo(-dx, -dy)
        ctx.lineTo(dx, dy)
        ctx.stroke()
      }
      ctx.restore()

      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fillStyle = '#ffffff'
      ctx.globalAlpha = Math.min(1, alpha + 0.18)
      ctx.fill()
      ctx.globalAlpha = 1
    }

    const render = (now) => {
      const timeSec = now * 0.001

      camera.panX += (camera.targetPanX - camera.panX) * 0.045
      camera.panY += (camera.targetPanY - camera.panY) * 0.045

      const target = focusRef.current
      const targetFocusX = target ? (target.x - 50) * -1.4 : 0
      const targetFocusY = target ? (target.y - 50) * -1.1 : 0
      const targetZoom = target ? 1.12 : 1

      camera.focusPanX += (targetFocusX - camera.focusPanX) * 0.055
      camera.focusPanY += (targetFocusY - camera.focusPanY) * 0.055
      camera.zoom += (targetZoom - camera.zoom) * 0.055

      // Blit pre-rendered deep-field nebulae & distant galaxies with subtle parallax
      const margin = 120
      const bgOffsetX = -margin + camera.panX * 12 + camera.focusPanX * 0.35
      const bgOffsetY = -margin + camera.panY * 10 + camera.focusPanY * 0.35

      ctx.save()
      if (camera.zoom !== 1) {
        ctx.translate(width * 0.5, height * 0.5)
        ctx.scale(camera.zoom, camera.zoom)
        ctx.translate(-width * 0.5, -height * 0.5)
      }
      ctx.drawImage(
        backdropCanvas,
        bgOffsetX,
        bgOffsetY,
        width + margin * 2,
        height + margin * 2,
      )
      ctx.restore()

      const centerX = width * 0.5
      const centerY = height * 0.5

      // Multi-depth starfield
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i]
        const ox = (camera.panX * 26 + camera.focusPanX) * s.depth
        const oy = (camera.panY * 22 + camera.focusPanY) * s.depth
        let sx = (s.x + ox + width * 2) % width
        let sy = (s.y + oy + height * 2) % height

        if (camera.zoom !== 1) {
          sx = centerX + (sx - centerX) * camera.zoom
          sy = centerY + (sy - centerY) * camera.zoom
        }

        const scintillation = prefersReducedMotion
          ? 1
          : 0.78 + 0.22 * Math.sin(timeSec * s.twinkleSpeed + s.phase)

        ctx.beginPath()
        ctx.arc(sx, sy, s.radius, 0, Math.PI * 2)
        ctx.fillStyle = s.color
        ctx.globalAlpha = s.baseAlpha * scintillation
        ctx.fill()
      }
      ctx.globalAlpha = 1

      // Selected bright foreground diffraction stars
      for (let i = 0; i < brightStars.length; i += 1) {
        const bs = brightStars[i]
        const ox = (camera.panX * 30 + camera.focusPanX) * bs.depth
        const oy = (camera.panY * 24 + camera.focusPanY) * bs.depth
        let sx = (bs.x + ox + width * 2) % width
        let sy = (bs.y + oy + height * 2) % height

        if (camera.zoom !== 1) {
          sx = centerX + (sx - centerX) * camera.zoom
          sy = centerY + (sy - centerY) * camera.zoom
        }

        drawDiffractionStar(sx, sy, bs.radius, bs.spikeLen, bs.alpha, bs.color)
      }

      if (!prefersReducedMotion && !pausedRef.current && !document.hidden) {
        rafId = window.requestAnimationFrame(render)
      } else {
        rafId = 0
      }
    }

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const syncAnimation = () => {
      if (!prefersReducedMotion && !pausedRef.current && !document.hidden) {
        if (!rafId) {
          rafId = window.requestAnimationFrame(render)
        }
      } else {
        stopLoop()
      }
    }

    const handleResize = () => {
      resize()
      if (!rafId) {
        render(performance.now())
      }
    }

    syncLoopRef.current = syncAnimation
    resize()
    render(performance.now())
    syncAnimation()

    window.addEventListener('resize', handleResize)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)
    document.addEventListener('visibilitychange', syncAnimation)

    return () => {
      stopLoop()
      syncLoopRef.current = null
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', syncAnimation)
    }
  }, [])

  return <canvas ref={canvasRef} className="cosmic-canvas" aria-hidden="true" />
}
