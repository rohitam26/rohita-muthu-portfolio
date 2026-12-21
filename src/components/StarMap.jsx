import { useEffect, useRef, useState } from 'react'
import { STARS } from '../data/universeData.js'
import PortraitCore from './PortraitCore.jsx'
import StarBurstLayer from './StarBurstLayer.jsx'

const CORE_X = 50
const CORE_Y = 50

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

  const buttonRefs = useRef([])
  const pinpointRefs = useRef([])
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
        '--focus-pan-x': `${(50 - activeStar.x) * 0.22}%`,
        '--focus-pan-y': `${(46 - activeStar.y) * 0.16}%`,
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

    const pinpoint = pinpointRefs.current[index]
    if (pinpoint) {
      const rect = pinpoint.getBoundingClientRect()
      setBurst({
        id: Date.now(),
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        tint: star.starTint,
      })
    }

    if (igniteTimerRef.current) {
      window.clearTimeout(igniteTimerRef.current)
    }
    setIgnitingStarId(star.id)
    igniteTimerRef.current = window.setTimeout(() => {
      setIgnitingStarId(null)
    }, 480)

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
      className={`celestial-stage ${selectedStarId ? 'is-focused' : ''} ${
        panelOpen ? 'has-panel' : ''
      }`}
      id="universe-main"
      style={stageTransformStyle}
    >
      {/* Astronomical particle burst & expanding shockwave on star selection */}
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
      <div className="core-anchor">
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

            return (
              <li
                key={star.id}
                className="celestial-star-item"
                style={{
                  '--star-x': `${star.x}%`,
                  '--star-y': `${star.y}%`,
                  '--star-tint': star.starTint,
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
                  <span
                    ref={(el) => {
                      pinpointRefs.current[index] = el
                    }}
                    className="star-pinpoint"
                    aria-hidden="true"
                  >
                    <span className="reticle-ring" />
                    <span className="pinpoint-halo" />
                    <span className="pinpoint-core" />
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
