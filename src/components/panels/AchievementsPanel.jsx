import { useState } from 'react'
import { ACHIEVEMENTS } from '../../data/universeData.js'

export default function AchievementsPanel() {
  const [selectedId, setSelectedId] = useState(ACHIEVEMENTS[0].id)

  return (
    <div className="dossier-stack">
      <p className="dossier-note">
        Interactive recognition constellation — select a star to inspect its citation.
      </p>

      <div className="honours-chart">
        <svg
          className="honours-svg"
          viewBox="0 0 100 72"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polyline
            points={ACHIEVEMENTS.map((a) => `${a.x},${a.y}`).join(' ')}
            className="honours-line"
          />
        </svg>

        {ACHIEVEMENTS.map((item) => {
          const isSelected = item.id === selectedId
          return (
            <button
              key={item.id}
              type="button"
              className={`honours-star ${isSelected ? 'is-selected' : ''}`}
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
              onClick={() => setSelectedId(item.id)}
              aria-pressed={isSelected}
              aria-label={item.title}
            >
              <span className="honours-star-point" aria-hidden="true" />
              <span className="honours-star-greek">{item.starCode}</span>
            </button>
          )
        })}
      </div>

      <ul className="honours-list">
        {ACHIEVEMENTS.map((item) => {
          const isSelected = item.id === selectedId
          return (
            <li key={item.id}>
              <button
                type="button"
                className={`honours-row ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedId(item.id)}
                aria-pressed={isSelected}
              >
                <span className="honours-symbol" aria-hidden="true">
                  {item.starCode}
                </span>
                <span className="honours-copy">
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
