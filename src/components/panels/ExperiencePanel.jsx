import { useState } from 'react'
import { EXPERIENCES } from '../../data/universeData.js'

export default function ExperiencePanel() {
  const [selectedId, setSelectedId] = useState(EXPERIENCES[0].id)

  return (
    <div className="dossier-stack">
      <p className="dossier-note">
        Chronological celestial trajectory across internships and engineering offers.
      </p>

      <div className="trajectory-list" role="list" aria-label="Experience trajectory">
        {EXPERIENCES.map((exp) => {
          const isSelected = exp.id === selectedId
          return (
            <div key={exp.id} className="trajectory-entry" role="listitem">
              <button
                type="button"
                className={`trajectory-card ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedId(exp.id)}
                aria-expanded={isSelected}
              >
                <span className="trajectory-node" aria-hidden="true" />
                <div className="trajectory-content">
                  <div className="trajectory-top">
                    <span className="section-kicker">{exp.nodeCode}</span>
                    <span className="trajectory-period">{exp.period}</span>
                  </div>
                  <h3 className="trajectory-org">{exp.organization}</h3>
                  <p className="trajectory-role">
                    {exp.role} <span className="trajectory-kind">• {exp.status}</span>
                  </p>
                  <p className="dossier-paragraph">{exp.detail}</p>
                </div>
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
