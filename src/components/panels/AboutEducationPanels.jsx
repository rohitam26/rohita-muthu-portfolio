import { EDUCATION, IDENTITY } from '../../data/universeData.js'

export function AboutPanel() {
  const focusAreas = [
    'Backend Engineering',
    'Machine Learning',
    'LLM Engineering',
    'Retrieval-Augmented Generation',
    'Applied AI Systems',
  ]

  return (
    <div className="dossier-stack">
      <div className="dossier-intro-block">
        <p className="editorial-quote">{IDENTITY.tagline}</p>
        <p className="dossier-paragraph">{IDENTITY.introSummary}</p>
      </div>

      <dl className="spec-grid">
        <div className="spec-item">
          <dt>Name</dt>
          <dd>{IDENTITY.name}</dd>
        </div>
        <div className="spec-item">
          <dt>Location</dt>
          <dd>{IDENTITY.location}</dd>
        </div>
        <div className="spec-item">
          <dt>Discipline</dt>
          <dd>{IDENTITY.role}</dd>
        </div>
        <div className="spec-item">
          <dt>Graduation</dt>
          <dd>Class of {IDENTITY.graduationYear}</dd>
        </div>
      </dl>

      <div className="dossier-section-block">
        <h3 className="section-kicker">Profile &amp; Research Interests</h3>
        <p className="dossier-paragraph">{IDENTITY.profileDescription}</p>
        <ul className="editorial-tag-list" aria-label="Areas of interest">
          {focusAreas.map((area) => (
            <li key={area} className="editorial-tag">
              {area}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function EducationPanel() {
  const cgpaRatio = Number(EDUCATION.cgpa) / Number(EDUCATION.cgpaScale)

  return (
    <div className="dossier-stack">
      <div className="dossier-section-block">
        <span className="section-kicker">Institution</span>
        <h3 className="editorial-subhead">{EDUCATION.institution}</h3>
        <p className="dossier-paragraph">{EDUCATION.degree}</p>
      </div>

      <dl className="spec-grid">
        <div className="spec-item">
          <dt>Expected Graduation</dt>
          <dd className="spec-figure">{EDUCATION.expectedGraduation}</dd>
        </div>
        <div className="spec-item">
          <dt>Cumulative GPA</dt>
          <dd className="spec-figure">
            {EDUCATION.cgpa} <span className="spec-unit">/ {EDUCATION.cgpaScale}</span>
          </dd>
        </div>
      </dl>

      <div className="scale-readout">
        <div className="scale-header">
          <span>Academic Scale</span>
          <span>
            {EDUCATION.cgpa} / {EDUCATION.cgpaScale}
          </span>
        </div>
        <div
          className="scale-track"
          role="progressbar"
          aria-label="CGPA on 10 point scale"
          aria-valuenow={Number(EDUCATION.cgpa)}
          aria-valuemin={0}
          aria-valuemax={Number(EDUCATION.cgpaScale)}
        >
          <div
            className="scale-marker"
            style={{ width: `${cgpaRatio * 100}%` }}
          />
        </div>
      </div>
    </div>
  )
}
