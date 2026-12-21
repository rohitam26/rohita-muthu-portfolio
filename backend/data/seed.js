import 'dotenv/config'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { closeDatabase, initializeDatabase } from '../database/database.js'

export const INITIAL_PROJECTS = [
  {
    title: 'StockGuard',
    description:
      'Distributed inventory and reservation system featuring atomic stock reservations, transactional outbox, Saga orchestration and reliable backend workflows.',
    category: 'Distributed Backend Systems',
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'RabbitMQ',
      'SQLAlchemy',
      'Pytest',
    ],
    github_url: 'https://github.com/rohitam26/stockguard',
    status: 'Completed',
  },
  {
    title: 'Adaptive Learning and Predictive Intelligence Platform',
    description:
      'Machine learning project developed during my internship, focused on adaptive learning and predictive intelligence.',
    category: 'Machine Learning & Applied AI',
    technologies: [
      'Python',
      'Scikit-learn',
      'PyTorch',
      'FastAPI',
      'React',
      'TypeScript',
      'SHAP',
    ],
    github_url:
      'https://github.com/rohitam26/adaptive-learning-predictive-intelligence',
    status: 'Completed',
  },
]

export function seedProjects(db) {
  const row = db.prepare('SELECT COUNT(*) AS count FROM projects').get()
  if (row && Number(row.count) > 0) {
    return { seeded: false, count: Number(row.count) }
  }

  const insert = db.prepare(`
    INSERT INTO projects (
      title,
      description,
      category,
      technologies,
      github_url,
      status
    ) VALUES (?, ?, ?, ?, ?, ?)
  `)

  db.exec('BEGIN;')
  try {
    for (const project of INITIAL_PROJECTS) {
      insert.run(
        project.title,
        project.description,
        project.category,
        JSON.stringify(project.technologies),
        project.github_url,
        project.status,
      )
    }
    db.exec('COMMIT;')
  } catch (error) {
    db.exec('ROLLBACK;')
    throw error
  }

  return { seeded: true, count: INITIAL_PROJECTS.length }
}

const isDirectExecution =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))

if (isDirectExecution) {
  try {
    const db = initializeDatabase()
    const result = seedProjects(db)
    console.log(
      result.seeded
        ? `Seeded ${result.count} projects into SQLite.`
        : `Projects table already initialized (${result.count} records).`,
    )
  } finally {
    closeDatabase()
  }
}
