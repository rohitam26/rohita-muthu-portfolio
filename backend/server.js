import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import { seedProjects } from './data/seed.js'
import {
  closeDatabase,
  getDatabase,
  initializeDatabase,
} from './database/database.js'
import projectsRouter from './routes/projects.js'

const app = express()
const port = Number(process.env.PORT) || 5000

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      // Allow non-browser requests (no Origin header) and configured frontend origins
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
      } else {
        callback(null, false)
      }
    },
  }),
)

app.use(express.json())
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  next()
})

// Initialize SQLite schema and ensure initial project records are seeded
const db = initializeDatabase()
seedProjects(db)

// Health check endpoint
app.get('/api/health', (_req, res) => {
  try {
    const activeDb = getDatabase()
    activeDb.prepare('SELECT 1 AS ok').get()
    res.status(200).json({
      status: 'ok',
      database: 'connected',
      timestamp: new Date().toISOString(),
    })
  } catch {
    res.status(503).json({
      status: 'error',
      database: 'unavailable',
    })
  }
})

// Project routes
app.use('/api/projects', projectsRouter)

// 404 handler for unknown API routes
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

// Safe global error handler (never leaks stack traces or DB details)
app.use((err, _req, res, _next) => {
  console.error('Unhandled backend error:', err.message)
  res.status(500).json({ error: 'Internal server error' })
})

const server = app.listen(port, () => {
  console.log(`Portfolio API listening on http://localhost:${port}`)
})

function shutdown(signal) {
  console.log(`Received ${signal}, shutting down cleanly...`)
  server.close(() => {
    closeDatabase()
    process.exit(0)
  })
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
