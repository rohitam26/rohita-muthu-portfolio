import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import BigBangIntro from './components/BigBangIntro.jsx'
import CosmicCanvas from './components/CosmicCanvas.jsx'
import SectionPanel from './components/SectionPanel.jsx'
import StarMap from './components/StarMap.jsx'
import { IDENTITY, STARS } from './data/universeData.js'

const INTRO_STORAGE_KEY = 'rohita-big-bang-seen'

function hasSeenIntroInSession() {
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState(() => !hasSeenIntroInSession())
  const [selectedStarId, setSelectedStarId] = useState(null)
  const [panelOpen, setPanelOpen] = useState(false)
  const [hoveredStarId, setHoveredStarId] = useState(null)
  const [exploredIds, setExploredIds] = useState([])
  const lastFocusedRef = useRef(null)
  const slewTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (slewTimerRef.current) {
        window.clearTimeout(slewTimerRef.current)
      }
    }
  }, [])

  const handleCompleteIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'true')
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setShowIntro(false)
  }, [])

  const handleReplayIntro = () => {
    if (slewTimerRef.current) {
      window.clearTimeout(slewTimerRef.current)
    }
    setPanelOpen(false)
    setSelectedStarId(null)
    setShowIntro(true)
  }

  const handleSelectStar = useCallback(
    (starId) => {
      if (!selectedStarId && document.activeElement instanceof HTMLElement) {
        lastFocusedRef.current = document.activeElement
      }

      if (slewTimerRef.current) {
        window.clearTimeout(slewTimerRef.current)
      }

      setSelectedStarId(starId)
      setExploredIds((prev) => (prev.includes(starId) ? prev : [...prev, starId]))

      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      // If panel is already open (Prev/Next switch) or reduced motion is set,
      // keep/open panel smoothly; otherwise slew camera toward star first.
      if (panelOpen || reducedMotion) {
        setPanelOpen(true)
      } else {
        slewTimerRef.current = window.setTimeout(() => {
          setPanelOpen(true)
        }, 340)
      }
    },
    [panelOpen, selectedStarId],
  )

  const handleClosePanel = useCallback(() => {
    if (slewTimerRef.current) {
      window.clearTimeout(slewTimerRef.current)
    }
    setPanelOpen(false)
    setSelectedStarId(null)
    window.requestAnimationFrame(() => {
      lastFocusedRef.current?.focus?.()
    })
  }, [])

  const cameraTarget =
    STARS.find((s) => s.id === (selectedStarId || hoveredStarId)) || null

  return (
    <div className={`observatory-shell ${panelOpen ? 'has-dossier-open' : ''}`}>
      <a href="#universe-main" className="skip-link">
        Skip to celestial chart
      </a>

      {/* Deep-Field Astrophotography Canvas */}
      <CosmicCanvas focusTarget={cameraTarget} />

      {/* Quiet Editorial Top Bar */}
      <header className="top-bar">
        <div className="top-brand">
          <span className="brand-wordmark">{IDENTITY.displayTitle}</span>
          <span className="brand-divider" aria-hidden="true">
            /
          </span>
          <span className="brand-sub">{IDENTITY.location}</span>
        </div>

        <button
          type="button"
          className="text-action-btn"
          onClick={handleReplayIntro}
        >
          Replay Intro
        </button>
      </header>

      {/* Main Spatial Sky Chart & Portrait */}
      <StarMap
        selectedStarId={selectedStarId}
        panelOpen={panelOpen}
        exploredIds={exploredIds}
        onSelectStar={handleSelectStar}
        onHoverStar={setHoveredStarId}
      />

      {/* Quiet Bottom Exploration Index */}
      <footer className="bottom-bar" aria-label="Celestial destination index">
        <p className="guide-note">
          {selectedStarId
            ? 'Press Esc or Return to Universe to reset camera'
            : 'Hover a star to preview • Click or use arrow keys to explore'}
        </p>

        <nav aria-label="Destination index" className="quick-index">
          {STARS.map((star) => {
            const isActive = selectedStarId === star.id
            const isExplored = exploredIds.includes(star.id)
            return (
              <button
                key={star.id}
                type="button"
                className={`index-num-btn ${isActive ? 'is-active' : ''} ${
                  isExplored ? 'is-explored' : ''
                }`}
                onClick={() => handleSelectStar(star.id)}
                aria-label={`${star.code} ${star.label}`}
                aria-pressed={isActive}
                title={`${star.code} ${star.label}`}
              >
                <span className="index-num">{star.code}</span>
                <span className="index-short">{star.label}</span>
              </button>
            )
          })}
        </nav>
      </footer>

      {/* Spatial Slide-Over Observatory Dossier */}
      <SectionPanel
        activeStarId={selectedStarId}
        isOpen={panelOpen}
        onClose={handleClosePanel}
        onSelectStar={handleSelectStar}
      />

      {/* Restrained Big Bang Opening */}
      {showIntro && <BigBangIntro onComplete={handleCompleteIntro} />}
    </div>
  )
}
