import express from 'express'
import { getDatabase, parseTechnologies } from '../database/database.js'

const router = express.Router()

// GET /api/projects — Returns all stored portfolio projects
router.get('/', (_req, res, next) => {
  try {
    const db = getDatabase()
    const rows = db
      .prepare(
        `SELECT
          id,
          title,
          description,
          category,
          technologies,
          github_url,
          status,
          created_at
        FROM projects
        ORDER BY id ASC`,
      )
      .all()

    const projects = rows.map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      category: row.category,
      technologies: parseTechnologies(row.technologies),
      github_url: row.github_url,
      status: row.status,
      created_at: row.created_at,
    }))

    res.status(200).json({
      projects,
      count: projects.length,
    })
  } catch (error) {
    next(error)
  }
})

export default router
