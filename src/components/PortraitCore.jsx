import { useState } from 'react'
import { IDENTITY } from '../data/universeData.js'

export default function PortraitCore({ onCenterClick }) {
  const [imageUnavailable, setImageUnavailable] = useState(false)

  return (
    <div className="portrait-core">
      <div className="portrait-atmosphere" aria-hidden="true" />

      <button
        type="button"
        className="portrait-aperture"
        onClick={onCenterClick}
        aria-label={`Open ${IDENTITY.name} — About Me`}
      >
        <span className="astrometric-ticks" aria-hidden="true" />

        {!imageUnavailable ? (
          <img
            src={IDENTITY.portraitSrc}
            alt={`Portrait of ${IDENTITY.name}`}
            className="portrait-img"
            width="212"
            height="212"
            fetchPriority="high"
            onError={() => setImageUnavailable(true)}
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
