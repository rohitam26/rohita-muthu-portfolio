import fs from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const backendRoot = path.resolve(__dirname, '..')

let dbInstance = null

export function resolveDatabasePath() {
  const configuredPath = process.env.DB_PATH || './database/portfolio.db'
  if (configuredPath === ':memory:') {
    return ':memory:'
  }
  return path.isAbsolute(configuredPath)
    ? configuredPath
    : path.resolve(backendRoot, configuredPath)
}

export function initializeDatabase() {
  if (dbInstance) {
    return dbInstance
  }

  const dbPath = resolveDatabasePath()
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true })
  }

  const db = new DatabaseSync(dbPath)
  db.exec('PRAGMA journal_mode = WAL;')

  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL UNIQUE,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      technologies TEXT NOT NULL,
      github_url TEXT,
      status TEXT NOT NULL DEFAULT 'Completed',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `)

  dbInstance = db
  return dbInstance
}

export function getDatabase() {
  if (!dbInstance) {
    return initializeDatabase()
  }
  return dbInstance
}

export function closeDatabase() {
  if (dbInstance) {
    dbInstance.close()
    dbInstance = null
  }
}

export function parseTechnologies(rawValue) {
  if (Array.isArray(rawValue)) return rawValue
  if (typeof rawValue !== 'string') return []
  try {
    const parsed = JSON.parse(rawValue)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}
