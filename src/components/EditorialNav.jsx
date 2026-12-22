import { useRef } from 'react'

export default function EditorialNav({
  destinations,
  activeSectionId,
  onSelectSection,
}) {
  const buttonRefs = useRef([])

  const handleKeyDown = (event, index) => {
    const lastIndex = destinations.length - 1
    let nextIndex = null

    if (event.key === 'ArrowDown') {
      nextIndex = index < lastIndex ? index + 1 : 0
    } else if (event.key === 'ArrowUp') {
      nextIndex = index > 0 ? index - 1 : lastIndex
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = lastIndex
    }

    if (nextIndex !== null) {
      event.preventDefault()
      buttonRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <nav className="editorial-nav" aria-label="Portfolio sections">
      <div className="editorial-nav-header">
        <span className="editorial-nav-kicker">INDEX</span>
        <span className="editorial-nav-count">
          01 — 0{destinations.length}
        </span>
      </div>

      <ol className="editorial-nav-list">
        {destinations.map((section, index) => {
          const isActive = activeSectionId === section.id
          return (
            <li
              key={section.id}
              className={`editorial-nav-item ${isActive ? 'is-active' : ''}`}
            >
              <button
                ref={(el) => {
                  buttonRefs.current[index] = el
                }}
                type="button"
                className={`editorial-nav-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectSection(section.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="nav-code">{section.code}</span>
                <span className="nav-copy">
                  <span className="nav-label">{section.label}</span>
                  <span className="nav-desc">{section.description}</span>
                </span>
                <span className="nav-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
