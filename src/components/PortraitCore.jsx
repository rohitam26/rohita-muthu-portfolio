import { useState } from 'react'
import { IDENTITY } from '../data/universeData.js'

export default function PortraitCore({ hasActiveSelection, onCenterClick }) {
  const [srcIndex, setSrcIndex] = useState(0)
  const sources = [IDENTITY.portraitSrc, IDENTITY.portraitFallbackSrc]
  const activeSrc = sources[srcIndex] || null

  const handleImageError = () => {
    setSrcIndex((prev) => prev + 1)
  }

  return (
    <div className={`portrait-core ${hasActiveSelection ? 'is-receded' : ''}`}>
      <div className="portrait-atmosphere" aria-hidden="true" />

      <button
        type="button"
        className="portrait-aperture"
        onClick={onCenterClick}
        aria-label={`Open ${IDENTITY.name} — About Me`}
      >
        <span className="astrometric-ticks" aria-hidden="true" />

        {activeSrc ? (
          <img
            src={activeSrc}
            alt={`Portrait of ${IDENTITY.name}`}
            className="portrait-img"
            width="212"
            height="212"
            fetchPriority="high"
            onError={handleImageError}
          />
        ) : (
          <span className="portrait-monogram" aria-hidden="true">
            {IDENTITY.initials}
          </span>
        )}
      </button>

      <div className="core-typography">
        <h1 className="core-name">{IDENTITY.displayTitle}</h1>
        <p className="core-caption">
          {IDENTITY.role} • {IDENTITY.location}
        </p>
      </div>
    </div>
  )
}
