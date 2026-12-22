import { useCallback, useEffect, useRef, useState } from 'react'
import { STARS } from '../data/universeData.js'
import { AboutPanel, EducationPanel } from './panels/AboutEducationPanels.jsx'
import AchievementsPanel from './panels/AchievementsPanel.jsx'
import ContactPanel from './panels/ContactPanel.jsx'
import ExperiencePanel from './panels/ExperiencePanel.jsx'
import ProjectsPanel from './panels/ProjectsPanel.jsx'
import SkillsPanel from './panels/SkillsPanel.jsx'

function PanelContent({ starId }) {
  switch (starId) {
    case 'about':
      return <AboutPanel />
    case 'education':
      return <EducationPanel />
    case 'skills':
      return <SkillsPanel />
    case 'projects':
      return <ProjectsPanel />
    case 'experience':
      return <ExperiencePanel />
    case 'achievements':
      return <AchievementsPanel />
    case 'contact':
      return <ContactPanel />
    default:
      return null
  }
}

export default function SectionPanel({
  activeStarId,
  isOpen,
  onClose,
  onSelectStar,
}) {
  const [isClosing, setIsClosing] = useState(false)
  const closeButtonRef = useRef(null)
  const closeTimerRef = useRef(null)

  const activeIndex = STARS.findIndex((s) => s.id === activeStarId)
  const activeStar = activeIndex >= 0 ? STARS[activeIndex] : null

  const triggerClose = useCallback(() => {
    if (isClosing) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reducedMotion) {
      onClose()
      return
    }

    setIsClosing(true)
    closeTimerRef.current = window.setTimeout(() => {
      setIsClosing(false)
      onClose()
    }, 240)
  }, [isClosing, onClose])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!isOpen || !activeStar) return undefined

    closeButtonRef.current?.focus()

    // Lock background scrolling while the observatory dossier is open
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        triggerClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, activeStar, triggerClose])

  if (!isOpen || !activeStar) return null

  const prevStar = STARS[(activeIndex - 1 + STARS.length) % STARS.length]
  const nextStar = STARS[(activeIndex + 1) % STARS.length]

  return (
    <div
      className={`dossier-scrim ${isClosing ? 'is-closing' : ''}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          triggerClose()
        }
      }}
    >
      <section
        className={`observatory-dossier ${isClosing ? 'is-closing' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-heading"
      >
        <header className="dossier-header">
          <div className="dossier-meta-block">
            <p className="dossier-catalog">
              {activeStar.code} / 0{STARS.length} • {activeStar.catalog} •{' '}
              {activeStar.coords}
            </p>
            <h2 id="dossier-heading" className="dossier-title">
              {activeStar.label}
            </h2>
            <p className="dossier-lead-desc">{activeStar.description}</p>

            {/* Subtle celestial destination sequence indicator */}
            <nav
              className="dossier-step-dots"
              aria-label="Destination sequence"
            >
              {STARS.map((star) => {
                const isCurrent = star.id === activeStar.id
                return (
                  <button
                    key={star.id}
                    type="button"
                    className={`step-dot-btn ${isCurrent ? 'is-current' : ''}`}
                    onClick={() => onSelectStar(star.id)}
                    aria-label={`${star.code} ${star.label}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    title={`${star.code} ${star.label}`}
                  >
                    <span className="step-dot-core" aria-hidden="true" />
                  </button>
                )
              })}
            </nav>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="dossier-close-btn"
            onClick={triggerClose}
            aria-label="Close and return to universe"
          >
            <span aria-hidden="true">×</span> Close
          </button>
        </header>

        <div key={activeStar.id} className="dossier-body">
          <PanelContent starId={activeStar.id} />
        </div>

        <footer className="dossier-footer">
          <button
            type="button"
            className="dossier-step-btn"
            onClick={() => onSelectStar(prevStar.id)}
          >
            ← {prevStar.code} {prevStar.label}
          </button>

          <button
            type="button"
            className="dossier-return-btn"
            onClick={triggerClose}
          >
            Return to Universe
          </button>

          <button
            type="button"
            className="dossier-step-btn"
            onClick={() => onSelectStar(nextStar.id)}
          >
            {nextStar.code} {nextStar.label} →
          </button>
        </footer>
      </section>
    </div>
  )
}
