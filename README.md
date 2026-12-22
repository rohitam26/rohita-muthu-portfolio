# Rohita Muthu | Full-Stack Developer Portfolio

Interactive deep-space themed full-stack portfolio built with React, Vite, Node.js, Express, and SQLite (`node:sqlite`).

## Overview

This application pairs an astrophotography-inspired React + Vite frontend with a lightweight Node.js + Express REST API backed by SQLite. Projects are persisted in SQLite, served through `/api/projects`, and fetched dynamically into the Projects panel using the native Fetch API.

## Features

- **Big Bang Opening Sequence:** Canvas-based cosmic opening animation with session persistence (`sessionStorage`), **Skip Intro** / **Replay Intro** controls, and `prefers-reduced-motion` support.
- **Deep-Space Backdrop:** Offscreen pre-rendered nebulae, distant galaxies, and pointer-parallax starfield that pauses cleanly while the intro plays or the browser tab is hidden.
- **Editorial Typographic Navigation:** Clean `01`–`07` numbered index covering **About Me**, **Education**, **Skills**, **Projects**, **Experience**, **Achievements**, and **Contact** with keyboard (`ArrowUp` / `ArrowDown` / `Home` / `End`) and mobile touch support.
- **Slide-Over Section Panel:** Right-side panel with staggered content transitions, `Escape` closing, background scroll lock, dot indicators, and Previous/Next section cycling.
- **SQLite-Driven Projects:** Fetches project records from Express (`/api/projects`) via Vite proxy (`/api`), with loading, error + retry, and empty states.

## Technology Stack

- **Frontend:** React 19, Vite, JavaScript (JSX), CSS3, HTML5 Canvas API
- **Backend:** Node.js (`>=22.5.0`), Express.js, built-in `node:sqlite`, `dotenv`, `cors`

## Architecture

```text
React + Vite (localhost:5173)
        │
        │ Fetch /api/projects (Vite dev proxy -> localhost:5000)
        ▼
Node.js + Express (localhost:5000)
        │
        │ Parameterized SQL queries (node:sqlite)
        ▼
SQLite Database (backend/database/portfolio.db)
        │
        └── 2 project records (StockGuard, Adaptive Learning and Predictive Intelligence Platform)
```

## Folder Structure

```text
about-me/
├── backend/
│   ├── data/
│   │   └── seed.js                # Idempotent SQLite seed data (2 projects)
│   ├── database/
│   │   └── database.js            # SQLite connection, schema init, and JSON parsing
│   ├── routes/
│   │   └── projects.js            # GET /api/projects route handler
│   ├── .env.example               # Example backend environment configuration
│   ├── package.json
│   └── server.js                  # Express app, middleware, health route, graceful shutdown
├── public/
│   └── images/
│       └── rohita.webp            # Optimized portrait image
├── src/
│   ├── components/
│   │   ├── panels/                # Section content components (incl. dynamic ProjectsPanel)
│   │   ├── BigBangIntro.jsx
│   │   ├── CosmicCanvas.jsx
│   │   ├── EditorialNav.jsx       # 01–07 typographic portfolio navigation
│   │   ├── PortraitCore.jsx
│   │   └── SectionPanel.jsx       # Slide-over section panel with prev/next & Escape support
│   ├── data/
│   │   └── universeData.js        # Static profile, education, skills, experience, honours & contact data
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── vite.config.js                 # Proxies /api requests to http://localhost:5000
└── README.md
```

## Prerequisites

- **Node.js `>=22.5.0`** (required for built-in `node:sqlite`)
- **npm**

## Installation

Install dependencies for both the frontend (root) and backend (`backend/`) in separate commands:

```bash
# 1. Install frontend dependencies from repository root
npm install

# 2. Install backend dependencies
cd backend
npm install
cd ..
```

## Environment Configuration

The backend works out of the box with defaults (`PORT=5000`), or you can create `backend/.env` from `backend/.env.example`:

```bash
cd backend
cp .env.example .env
```

Default variables in `backend/.env.example`:

```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
DB_PATH=./database/portfolio.db
```

## SQLite Database Initialization & Seeding

Starting the backend automatically initializes the `projects` table and runs an idempotent seed if the table is empty. You can also initialize and seed manually before starting the server:

```bash
cd backend
npm run seed
```

### Schema (`projects`)

- `id` (`INTEGER PRIMARY KEY AUTOINCREMENT`)
- `title` (`TEXT NOT NULL UNIQUE`)
- `description` (`TEXT NOT NULL`)
- `category` (`TEXT NOT NULL`)
- `technologies` (`TEXT NOT NULL` — stored as JSON string, returned as an array)
- `github_url` (`TEXT NOT NULL`)
- `status` (`TEXT NOT NULL DEFAULT 'Completed'`)
- `created_at` (`TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP`)

Initial seed records:
1. **StockGuard** (`https://github.com/rohitam26/stockguard`)
2. **Adaptive Learning and Predictive Intelligence Platform** (`https://github.com/rohitam26/adaptive-learning-predictive-intelligence`)

## Running Locally (Two Terminals Required)

Local development requires **two separate terminals**: one for the Express backend and one for the Vite frontend.

### Terminal 1 — Start the Backend

```bash
cd backend
npm run start
```

Available backend scripts (`backend/package.json`):
- `npm run start` — Starts Express with `node server.js`
- `npm run dev` — Starts Express in watch mode (`node --watch server.js`)
- `npm run seed` — Initializes the database schema and seeds the two initial projects

### Terminal 2 — Start the Frontend

From the repository root:

```bash
npm run dev
```

Available frontend scripts (`package.json`):
- `npm run dev` — Starts the Vite development server on `http://localhost:5173`
- `npm run build` — Creates the production bundle in `dist/`
- `npm run lint` — Runs `oxlint`
- `npm run preview` — Previews the built `dist/` bundle

Open `http://localhost:5173` in your browser.

## API Documentation

### `GET /api/health`

Verifies server status and checks SQLite connectivity.

**Response (`200 OK`):**

```json
{
  "status": "ok",
  "database": "connected",
  "timestamp": "2026-12-22T17:29:45.275Z"
}
```

### `GET /api/projects`

Retrieves all project records from SQLite ordered by `id ASC`.

**Response (`200 OK`):**

```json
{
  "projects": [
    {
      "id": 1,
      "title": "StockGuard",
      "description": "Distributed inventory and reservation system featuring atomic stock reservations, transactional outbox, Saga orchestration and reliable backend workflows.",
      "category": "Distributed Backend Systems",
      "technologies": ["Python", "FastAPI", "PostgreSQL", "RabbitMQ", "SQLAlchemy", "Pytest"],
      "github_url": "https://github.com/rohitam26/stockguard",
      "status": "Completed",
      "created_at": "2026-12-22 17:00:00"
    },
    {
      "id": 2,
      "title": "Adaptive Learning and Predictive Intelligence Platform",
      "description": "Machine learning internship project focused on adaptive learning and predictive intelligence.",
      "category": "Machine Learning & Applied AI",
      "technologies": ["Python", "Scikit-learn", "PyTorch", "FastAPI", "React", "TypeScript", "SHAP"],
      "github_url": "https://github.com/rohitam26/adaptive-learning-predictive-intelligence",
      "status": "Completed",
      "created_at": "2026-12-22 17:00:00"
    }
  ],
  "count": 2
}
```

## Troubleshooting

- **`Unable to load projects from the backend API` in the Projects section:** Ensure Terminal 1 (`cd backend && npm run start`) is running on port `5000` so Vite's `/api` proxy can reach Express.
- **Node version error with `node:sqlite`:** Upgrade to Node.js `v22.5.0` or newer (`node --version`).
- **Windows PowerShell `npm` script execution error:** Run `npm.cmd run dev` instead of `npm run dev`, or use Command Prompt / Git Bash.
- **Resetting SQLite records:** Stop the backend, delete `backend/database/portfolio.db*`, then run `cd backend && npm run seed`.
