import { useState } from 'react'
import { PROJECTS } from '../../data/universeData.js'

export default function ProjectsPanel() {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id)
  const activeProject =
    PROJECTS.find((project) => project.id === selectedId) || PROJECTS[0]

  return (
    <div className="dossier-stack">
      <p className="dossier-note">
        Select a planetary work to inspect its architectural summary and stack.
      </p>

      {/* Celestial body ephemeris selector */}
      <div className="ephemeris-grid" role="tablist" aria-label="Project planets">
        {PROJECTS.map((project) => {
          const isSelected = project.id === activeProject.id
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`ephemeris-item ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setSelectedId(project.id)}
            >
              <span
                className="crescent-disc"
                style={{
                  background: project.surfaceTone,
                  boxShadow: `0 0 16px ${project.limbTint}`,
                }}
                aria-hidden="true"
              />
              <span className="ephemeris-label">
                <span className="ephemeris-code">{project.designation}</span>
                <span className="ephemeris-title">{project.title}</span>
                {project.status && (
                  <span className="status-tag">{project.status}</span>
                )}
              </span>
            </button>
          )
        })}
      </div>

      {/* Selected celestial work dossier */}
      <article
        key={activeProject.id}
        className="planet-dossier"
        role="tabpanel"
        aria-label={activeProject.title}
      >
        <div className="planet-dossier-head">
          <span
            className="crescent-disc crescent-disc-lg"
            style={{
              background: activeProject.surfaceTone,
              boxShadow: `0 0 28px ${activeProject.limbTint}`,
            }}
            aria-hidden="true"
          />
          <div>
            <div className="planet-meta-line">
              <span className="section-kicker">{activeProject.designation}</span>
              {activeProject.status && (
                <span className="status-tag">{activeProject.status}</span>
              )}
            </div>
            <h3 className="editorial-subhead">{activeProject.title}</h3>
            <p className="planet-subtitle">{activeProject.subtitle}</p>
          </div>
        </div>

        <p className="dossier-paragraph">{activeProject.description}</p>

        {activeProject.technologies.length > 0 && (
          <div className="dossier-section-block">
            <h4 className="section-kicker">Technologies</h4>
            <ul className="editorial-tag-list">
              {activeProject.technologies.map((tech) => (
                <li key={tech} className="editorial-tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </div>
  )
}
