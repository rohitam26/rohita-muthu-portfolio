import { useState } from 'react'
import { SKILL_GROUPS } from '../../data/universeData.js'

export default function SkillsPanel() {
  const [selectedDomain, setSelectedDomain] = useState('all')

  const visibleGroups =
    selectedDomain === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedDomain)

  return (
    <div className="dossier-stack">
      <div className="editorial-tabs" role="group" aria-label="Filter skills by discipline">
        <button
          type="button"
          className={`editorial-tab ${selectedDomain === 'all' ? 'is-active' : ''}`}
          onClick={() => setSelectedDomain('all')}
          aria-pressed={selectedDomain === 'all'}
        >
          All
        </button>
        {SKILL_GROUPS.map((group) => (
          <button
            key={group.id}
            type="button"
            className={`editorial-tab ${selectedDomain === group.id ? 'is-active' : ''}`}
            onClick={() => setSelectedDomain(group.id)}
            aria-pressed={selectedDomain === group.id}
          >
            {group.domain}
          </button>
        ))}
      </div>

      <div className="discipline-ledger">
        {visibleGroups.map((group) => (
          <section key={group.id} className="discipline-row" aria-label={group.domain}>
            <h3 className="discipline-name">{group.domain}</h3>
            <ul className="editorial-tag-list">
              {group.items.map((skill) => (
                <li key={skill} className="editorial-tag">
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
