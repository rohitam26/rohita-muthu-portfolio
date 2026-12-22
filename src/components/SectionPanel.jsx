import { useCallback, useEffect, useRef, useState } from 'react'
import { DESTINATIONS } from '../data/universeData.js'
import { AboutPanel, EducationPanel } from './panels/AboutEducationPanels.jsx'
import AchievementsPanel from './panels/AchievementsPanel.jsx'
import ContactPanel from './panels/ContactPanel.jsx'
import ExperiencePanel from './panels/ExperiencePanel.jsx'
import ProjectsPanel from './panels/ProjectsPanel.jsx'
import SkillsPanel from './panels/SkillsPanel.jsx'

function PanelContent({ sectionId }) {
  switch (sectionId) {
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
  activeSectionId,
  isOpen,
  onClose,
  onSelectSection,
}) {
  const [isClosing, setIsClosing] = useState(false)
  const closeButtonRef = useRef(null)
  const closeTimerRef = useRef(null)

  const activeIndex = DESTINATIONS.findIndex((s) => s.id === activeSectionId)
  const activeSection = activeIndex >= 0 ? DESTINATIONS[activeIndex] : null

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
    if (!isOpen || !activeSection) return undefined

    closeButtonRef.current?.focus()

    // Lock background scrolling while the content panel is open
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
  }, [isOpen, activeSection, triggerClose])

  if (!isOpen || !activeSection) return null

  const prevSection =
    DESTINATIONS[(activeIndex - 1 + DESTINATIONS.length) % DESTINATIONS.length]
  const nextSection = DESTINATIONS[(activeIndex + 1) % DESTINATIONS.length]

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
              {activeSection.code} / 0{DESTINATIONS.length} •{' '}
              {activeSection.catalog}
            </p>
            <h2 id="dossier-heading" className="dossier-title">
              {activeSection.label}
            </h2>
            <p className="dossier-lead-desc">{activeSection.description}</p>

            <nav
              className="dossier-step-dots"
              aria-label="Section sequence"
            >
              {DESTINATIONS.map((section) => {
                const isCurrent = section.id === activeSection.id
                return (
                  <button
                    key={section.id}
                    type="button"
                    className={`step-dot-btn ${isCurrent ? 'is-current' : ''}`}
                    onClick={() => onSelectSection(section.id)}
                    aria-label={`${section.code} ${section.label}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    title={`${section.code} ${section.label}`}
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
            aria-label="Close panel"
          >
            <span aria-hidden="true">×</span> Close
          </button>
        </header>

        <div key={activeSection.id} className="dossier-body">
          <PanelContent sectionId={activeSection.id} />
        </div>

        <footer className="dossier-footer">
          <button
            type="button"
            className="dossier-step-btn"
            onClick={() => onSelectSection(prevSection.id)}
          >
            ← {prevSection.code} {prevSection.label}
          </button>

          <button
            type="button"
            className="dossier-return-btn"
            onClick={triggerClose}
          >
            Close Panel
          </button>

          <button
            type="button"
            className="dossier-step-btn"
            onClick={() => onSelectSection(nextSection.id)}
          >
            {nextSection.code} {nextSection.label} →
          </button>
        </footer>
      </section>
    </div>
  )
}
