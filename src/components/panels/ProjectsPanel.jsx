import { useEffect, useState } from 'react'

const PLANET_TONES = [
  {
    designation: 'BODY I',
    surfaceTone:
      'radial-gradient(circle at 26% 28%, #efe0c9 0%, #8b7355 46%, #181411 82%, #060608 100%)',
    limbTint: 'rgba(232, 208, 174, 0.22)',
  },
  {
    designation: 'BODY II',
    surfaceTone:
      'radial-gradient(circle at 28% 30%, #dce7f5 0%, #5e7491 45%, #0c121e 82%, #05070c 100%)',
    limbTint: 'rgba(186, 212, 244, 0.25)',
  },
]

function getPlanetTone(index) {
  return PLANET_TONES[index % PLANET_TONES.length]
}

export default function ProjectsPanel() {
  const [projects, setProjects] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProjects() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch('/api/projects', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        })

        if (!response.ok) {
          throw new Error(`API returned status ${response.status}`)
        }

        const data = await response.json()
        const records = Array.isArray(data) ? data : data.projects
        if (!Array.isArray(records)) {
          throw new Error('Unexpected API response format')
        }

        setProjects(records)
        setSelectedId((prev) =>
          records.some((item) => item.id === prev)
            ? prev
            : records[0]?.id ?? null,
        )
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(
          'Unable to load projects from the backend API. Verify that the Express server is running.',
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadProjects()

    return () => controller.abort()
  }, [reloadCount])

  if (loading) {
    return (
      <div className="dossier-stack">
        <div className="panel-state-box" role="status" aria-live="polite">
          <span className="state-beacon" aria-hidden="true" />
          <p className="dossier-paragraph">
            Loading project records from SQLite database...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="dossier-stack">
        <div className="panel-state-box is-error" role="alert">
          <p className="dossier-paragraph">{error}</p>
          <button
            type="button"
            className="retry-btn"
            onClick={() => setReloadCount((count) => count + 1)}
          >
            Retry Connection
          </button>
        </div>
      </div>
    )
  }

  if (projects.length === 0) {
    return (
      <div className="dossier-stack">
        <div className="panel-state-box">
          <p className="dossier-paragraph">
            No projects are currently stored in the database.
          </p>
        </div>
      </div>
    )
  }

  const activeIndex = Math.max(
    0,
    projects.findIndex((project) => project.id === selectedId),
  )
  const activeProject = projects[activeIndex] || projects[0]
  const activeTone = getPlanetTone(activeIndex)

  return (
    <div className="dossier-stack">
      <p className="dossier-note">
        Loaded dynamically from SQLite via Express API — select a body to inspect.
      </p>

      {/* Celestial body ephemeris selector */}
      <div className="ephemeris-grid" role="tablist" aria-label="Project records">
        {projects.map((project, index) => {
          const isSelected = project.id === activeProject.id
          const tone = getPlanetTone(index)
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
                  background: tone.surfaceTone,
                  boxShadow: `0 0 16px ${tone.limbTint}`,
                }}
                aria-hidden="true"
              />
              <span className="ephemeris-label">
                <span className="ephemeris-code">{tone.designation}</span>
                <span className="ephemeris-title">{project.title}</span>
                {project.status && (
                  <span className="status-tag">{project.status}</span>
                )}
              </span>
            </button>
          )
        })}
      </div>

      {/* Selected project dossier */}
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
              background: activeTone.surfaceTone,
              boxShadow: `0 0 28px ${activeTone.limbTint}`,
            }}
            aria-hidden="true"
          />
          <div>
            <div className="planet-meta-line">
              <span className="section-kicker">{activeTone.designation}</span>
              {activeProject.status && (
                <span className="status-tag">{activeProject.status}</span>
              )}
            </div>
            <h3 className="editorial-subhead">{activeProject.title}</h3>
            <p className="planet-subtitle">{activeProject.category}</p>
          </div>
        </div>

        <p className="dossier-paragraph">{activeProject.description}</p>

        {Array.isArray(activeProject.technologies) &&
          activeProject.technologies.length > 0 && (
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

        {activeProject.github_url && (
          <div className="project-actions-row">
            <a
              href={activeProject.github_url}
              target="_blank"
              rel="noreferrer"
              className="project-repo-link"
            >
              View Repository on GitHub ↗
            </a>
          </div>
        )}
      </article>
    </div>
  )
}
