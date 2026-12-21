import { useEffect, useRef } from 'react'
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
  const closeButtonRef = useRef(null)
  const activeIndex = STARS.findIndex((s) => s.id === activeStarId)
  const activeStar = activeIndex >= 0 ? STARS[activeIndex] : null

  useEffect(() => {
    if (!isOpen || !activeStar) return undefined

    closeButtonRef.current?.focus()

    // Lock background page scroll while right-side dossier is open
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, activeStar, onClose])

  if (!isOpen || !activeStar) return null

  const prevStar = STARS[(activeIndex - 1 + STARS.length) % STARS.length]
  const nextStar = STARS[(activeIndex + 1) % STARS.length]

  return (
    <div
      className="dossier-scrim"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <section
        className="observatory-dossier"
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
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="dossier-close-btn"
            onClick={onClose}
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
            onClick={onClose}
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
