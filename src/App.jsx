import { useCallback, useRef, useState } from 'react'
import './App.css'
import BigBangIntro from './components/BigBangIntro.jsx'
import CosmicCanvas from './components/CosmicCanvas.jsx'
import EditorialNav from './components/EditorialNav.jsx'
import PortraitCore from './components/PortraitCore.jsx'
import SectionPanel from './components/SectionPanel.jsx'
import { DESTINATIONS, IDENTITY } from './data/universeData.js'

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
  const [selectedSectionId, setSelectedSectionId] = useState(null)
  const [panelOpen, setPanelOpen] = useState(false)
  const lastFocusedRef = useRef(null)

  const handleCompleteIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'true')
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setShowIntro(false)
  }, [])

  const handleReplayIntro = () => {
    setPanelOpen(false)
    setSelectedSectionId(null)
    setShowIntro(true)
  }

  const handleSelectSection = useCallback(
    (sectionId) => {
      if (!panelOpen && document.activeElement instanceof HTMLElement) {
        lastFocusedRef.current = document.activeElement
      }

      setSelectedSectionId(sectionId)
      setPanelOpen(true)
    },
    [panelOpen],
  )

  const handleClosePanel = useCallback(() => {
    setPanelOpen(false)
    setSelectedSectionId(null)
    window.requestAnimationFrame(() => {
      lastFocusedRef.current?.focus?.()
    })
  }, [])

  return (
    <div className="observatory-shell">
      <a href="#portfolio-main" className="skip-link">
        Skip to portfolio navigation
      </a>

      {/* Deep-Field Astrophotography Canvas */}
      <CosmicCanvas isPaused={showIntro} />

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

      {/* Main Editorial Overview & Section Index */}
      <main id="portfolio-main" className="editorial-stage">
        <section className="editorial-identity" aria-label="Introduction">
          <PortraitCore onCenterClick={() => handleSelectSection('about')} />
          <p className="identity-summary">{IDENTITY.introSummary}</p>
        </section>

        <section className="editorial-directory" aria-label="Portfolio index">
          <EditorialNav
            destinations={DESTINATIONS}
            activeSectionId={selectedSectionId}
            onSelectSection={handleSelectSection}
          />
        </section>
      </main>

      {/* Slide-Over Section Dossier */}
      <SectionPanel
        activeSectionId={selectedSectionId}
        isOpen={panelOpen}
        onClose={handleClosePanel}
        onSelectSection={handleSelectSection}
      />

      {/* Restrained Big Bang Opening */}
      {showIntro && <BigBangIntro onComplete={handleCompleteIntro} />}
    </div>
  )
}
