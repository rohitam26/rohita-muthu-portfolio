import { useEffect, useRef, useState } from 'react'
import { STARS } from '../data/universeData.js'
import PortraitCore from './PortraitCore.jsx'
import StarBurstLayer from './StarBurstLayer.jsx'

const CORE_X = 50
const CORE_Y = 50

// Natural luminous scale derived from apparent magnitude (lower mag = brighter star)
function getStarScale(magnitude) {
  const mag = Number(magnitude) || 1.2
  return Number((1.28 - mag * 0.22).toFixed(2))
}

export default function StarMap({
  selectedStarId,
  panelOpen,
  exploredIds,
  onSelectStar,
  onHoverStar,
}) {
  const [hoveredStarId, setHoveredStarId] = useState(null)
  const [ignitingStarId, setIgnitingStarId] = useState(null)
  const [burst, setBurst] = useState(null)

  const stageRef = useRef(null)
  const buttonRefs = useRef([])
  const starOriginRefs = useRef([])
  const coreAnchorRef = useRef(null)
  const touchOriginRef = useRef(null)
  const scrollDraggedRef = useRef(false)
  const igniteTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (igniteTimerRef.current) {
        window.clearTimeout(igniteTimerRef.current)
      }
    }
  }, [])

  const activeStar = STARS.find((s) => s.id === selectedStarId) || null
  const hoveredStar = STARS.find((s) => s.id === hoveredStarId) || null
  const highlightedId = selectedStarId || hoveredStarId

  const stageTransformStyle = activeStar
    ? {
        '--focus-pan-x': `${(50 - activeStar.x) * 0.2}%`,
        '--focus-pan-y': `${(46 - activeStar.y) * 0.14}%`,
      }
    : undefined

  const setHover = (starId) => {
    setHoveredStarId(starId)
    onHoverStar?.(starId)
  }

  const handleTouchStart = (event) => {
    const touch = event.touches?.[0]
    if (!touch) return
    touchOriginRef.current = { x: touch.clientX, y: touch.clientY }
    scrollDraggedRef.current = false
  }

  const handleTouchMove = (event) => {
    const touch = event.touches?.[0]
    const origin = touchOriginRef.current
    if (!touch || !origin) return
    const dist = Math.hypot(touch.clientX - origin.x, touch.clientY - origin.y)
    if (dist > 10) {
      scrollDraggedRef.current = true
    }
  }

  const handleStarActivate = (star, index) => {
    if (scrollDraggedRef.current) {
      scrollDraggedRef.current = false
      return
    }

    const stageEl = stageRef.current
    const starEl = starOriginRefs.current[index]
    const coreEl = coreAnchorRef.current
    if (stageEl && starEl) {
      const stageRect = stageEl.getBoundingClientRect()
      const scaleX = stageRect.width / Math.max(stageEl.clientWidth, 1)
      const scaleY = stageRect.height / Math.max(stageEl.clientHeight, 1)
      const rect = starEl.getBoundingClientRect()
      const coreRect = coreEl?.getBoundingClientRect()
      setBurst({
        id: Date.now(),
        x: (rect.left + rect.width / 2 - stageRect.left) / scaleX,
        y: (rect.top + rect.height / 2 - stageRect.top) / scaleY,
        originX: coreRect
          ? (coreRect.left + coreRect.width / 2 - stageRect.left) / scaleX
          : undefined,
        originY: coreRect
          ? (coreRect.top + coreRect.height * 0.42 - stageRect.top) / scaleY
          : undefined,
        tint: star.starTint,
      })
    }

    if (igniteTimerRef.current) {
      window.clearTimeout(igniteTimerRef.current)
    }
    setIgnitingStarId(star.id)
    igniteTimerRef.current = window.setTimeout(() => {
      setIgnitingStarId(null)
    }, 520)

    onSelectStar(star.id)
  }

  const handleStarKeyDown = (event, index) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      const nextIndex = (index + 1) % STARS.length
      buttonRefs.current[nextIndex]?.focus()
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      const prevIndex = (index - 1 + STARS.length) % STARS.length
      buttonRefs.current[prevIndex]?.focus()
    }
  }

  return (
    <main
      ref={stageRef}
      className={`celestial-stage ${selectedStarId ? 'is-focused' : ''} ${
        panelOpen ? 'has-panel' : ''
      }`}
      id="universe-main"
      style={stageTransformStyle}
    >
      {/* Stage-locked particle burst, light trail & shockwave on star activation */}
      <StarBurstLayer burst={burst} />

      {/* Subtle astrometric constellation & connecting vector lines */}
      <svg
        className="astrometry-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <ellipse
          cx="50"
          cy="50"
          rx="36"
          ry="37"
          className="ecliptic-circle"
        />

        {STARS.map((star, index) => {
          const next = STARS[(index + 1) % STARS.length]
          return (
            <line
              key={`arc-${star.id}`}
              x1={star.x}
              y1={star.y}
              x2={next.x}
              y2={next.y}
              className="constellation-thread"
            />
          )
        })}

        {STARS.map((star) => {
          const isHighlighted = star.id === highlightedId
          return (
            <line
              key={`vector-${star.id}`}
              x1={CORE_X}
              y1={CORE_Y}
              x2={star.x}
              y2={star.y}
              className={`radial-vector ${isHighlighted ? 'is-highlighted' : ''}`}
            />
          )
        })}

        {/* Illuminated connecting constellation line to the selected destination */}
        {activeStar && (
          <line
            x1={CORE_X}
            y1={CORE_Y}
            x2={activeStar.x}
            y2={activeStar.y}
            className="constellation-active-beam"
          />
        )}
      </svg>

      {/* Natural Portrait Integration at Center */}
      <div ref={coreAnchorRef} className="core-anchor">
        <PortraitCore onCenterClick={() => onSelectStar('about')} />
      </div>

      {/* Interactive 7-Star Navigation Destinations */}
      <nav className="celestial-nav" aria-label="Celestial destinations">
        <ul className="celestial-star-list">
          {STARS.map((star, index) => {
            const isActive = selectedStarId === star.id
            const isIgniting = ignitingStarId === star.id
            const isExplored = exploredIds.includes(star.id)
            const alignLeft = star.x > 55
            const starScale = getStarScale(star.magnitude)

            return (
              <li
                key={star.id}
                className={`celestial-star-item ${
                  alignLeft ? 'item-label-left' : ''
                }`}
                style={{
                  '--star-x': `${star.x}%`,
                  '--star-y': `${star.y}%`,
                  '--star-tint': star.starTint,
                  '--star-scale': starScale,
                  '--twinkle-delay': `${index * -0.9}s`,
                }}
              >
                <button
                  ref={(el) => {
                    buttonRefs.current[index] = el
                  }}
                  type="button"
                  className={`celestial-star-btn ${isActive ? 'is-active' : ''} ${
                    isIgniting ? 'is-igniting' : ''
                  } ${isExplored ? 'is-explored' : ''} ${
                    alignLeft ? 'label-left' : ''
                  }`}
                  aria-pressed={isActive}
                  aria-label={`${star.code} ${star.label}: ${star.description}`}
                  onClick={() => handleStarActivate(star, index)}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onKeyDown={(e) => handleStarKeyDown(e, index)}
                  onMouseEnter={() => setHover(star.id)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(star.id)}
                  onBlur={() => setHover(null)}
                >
                  {/* Layered circular telescope-captured astronomical star */}
                  <span
                    ref={(el) => {
                      starOriginRefs.current[index] = el
                    }}
                    className="astronomical-star"
                    aria-hidden="true"
                  >
                    <span className="star-scatter" />
                    <span className="star-bloom" />
                    <span className="star-corona" />
                    <span className="star-dust-mote mote-1" />
                    <span className="star-dust-mote mote-2" />
                    <span className="star-dust-mote mote-3" />
                    <span className="star-dust-mote mote-4" />
                    <span className="star-nucleus" />
                  </span>

                  <span className="star-designation">
                    <span className="star-index">
                      <span className="star-num">{star.code}</span> {star.label}
                    </span>
                    <span className="star-desc">{star.description}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Live astrometric telemetry readout */}
      <div className="sky-telemetry" aria-live="polite">
        {activeStar || hoveredStar ? (
          <span>
            {(activeStar || hoveredStar).catalog} •{' '}
            {(activeStar || hoveredStar).coords} • MAG{' '}
            {(activeStar || hoveredStar).magnitude}
          </span>
        ) : (
          <span>DEEP SKY CHART • SELECT A STAR TO NAVIGATE</span>
        )}
      </div>
    </main>
  )
}
