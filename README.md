# Rohita Muthu | Cosmic Portfolio

An interactive full-stack personal portfolio built with **React + Vite** on the frontend and **Node.js + Express + SQLite** on the backend.

Repository: https://github.com/rohitam26/rohita-muthu-portfolio

## Features

- **Big Bang Opening Sequence:** Restrained deep-space canvas animation transitioning into the main portfolio, with **Skip Intro**, `sessionStorage` persistence, and `prefers-reduced-motion` support.
- **Deep-Field Astronomical Canvas:** Multi-depth blackbody starfield, procedural spiral and elliptical galaxies, interstellar dust formations, diffraction-spike stars, and camera/pointer parallax that pauses automatically during the intro or when the browser tab is hidden.
- **Star-Based Navigation & Particle Burst:** Seven interactive destinations (`01 About Me`, `02 Education`, `03 Skills`, `04 Projects`, `05 Experience`, `06 Achievements`, `07 Contact`) with starlight ignition, shockwave & particle bursts, illuminated constellation vectors, keyboard navigation, and a staggered right-side dossier panel.
- **Dynamic SQLite Projects API:** `ProjectsPanel` fetches project records dynamically from `/api/projects` via the Fetch API with loading, error/retry, and empty states.

## Technology Stack

### Frontend
- React 19
- Vite 8 (with `/api` dev proxy)
- JavaScript (ES6+) & JSX
- HTML5, CSS3 & HTML5 Canvas API
- Oxlint

### Backend
- Node.js (`>=22.5.0`, using built-in `node:sqlite`)
- Express 4
- SQLite (`portfolio.db`)
- `cors` & `dotenv`

## Architecture

- **Frontend (`src/`):** Single-page React application rendering the deep-space canvas, central portrait (`public/images/rohita.webp`), astrometric star map, and slide-over section panels. Portfolio profile, education, skills, experience, achievements, and contact links live in `src/data/universeData.js`, while `ProjectsPanel.jsx` loads live project records from the backend API.
- **Backend (`backend/`):** Express REST API initializing a WAL-mode SQLite database (`backend/database/database.js`), seeding the initial project records idempotently on startup (`backend/data/seed.js`), and exposing `/api/health` and `/api/projects` (`backend/routes/projects.js`). During local development, Vite proxies `/api/*` requests to `http://localhost:5000`.

## Folder Structure

```text
├── backend/
│   ├── data/
│   │   └── seed.js
│   ├── database/
│   │   └── database.js
│   ├── routes/
│   │   └── projects.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── images/
│       └── rohita.webp
├── src/
│   ├── components/
│   │   ├── panels/
│   │   │   ├── AboutEducationPanels.jsx
│   │   │   ├── AchievementsPanel.jsx
│   │   │   ├── ContactPanel.jsx
│   │   │   ├── ExperiencePanel.jsx
│   │   │   ├── ProjectsPanel.jsx
│   │   │   └── SkillsPanel.jsx
│   │   ├── BigBangIntro.jsx
│   │   ├── CosmicCanvas.jsx
│   │   ├── PortraitCore.jsx
│   │   ├── SectionPanel.jsx
│   │   ├── StarBurstLayer.jsx
│   │   └── StarMap.jsx
│   ├── data/
│   │   └── universeData.js
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Prerequisites

- **Node.js `>=22.5.0`** (required for built-in `node:sqlite`)
- **npm** (included with Node.js)

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/rohitam26/rohita-muthu-portfolio.git
   cd rohita-muthu-portfolio
   ```

2. **Install frontend dependencies:**
   ```bash
   npm install
   ```

3. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

4. **Configure backend environment variables (optional):**
   Copy `backend/.env.example` to `backend/.env` if you want to customize the defaults:
   ```env
   PORT=5000
   DB_PATH=./database/portfolio.db
   CORS_ORIGIN=http://localhost:5173
   ```

## Running the Application

Run the backend and frontend in two separate terminals:

### 1. Start the Backend (`http://localhost:5000`)
```bash
cd backend
npm run dev
# or for standard start:
npm start
```

### 2. Start the Frontend (`http://localhost:5173`)
From the repository root:
```bash
npm run dev
```

### Other Frontend Scripts
```bash
npm run lint      # Run Oxlint checks
npm run build     # Build production bundle into dist/
npm run preview   # Preview production bundle locally
```

## SQLite Database Initialization

- On backend startup (`server.js`), `initializeDatabase()` creates `backend/database/portfolio.db` (if missing) and ensures the `projects` table exists (`id`, `title`, `description`, `category`, `technologies`, `github_url`, `status`, `created_at`).
- `seedProjects()` checks `SELECT COUNT(*) FROM projects` and inserts the two initial projects (**StockGuard** and **Adaptive Learning and Predictive Intelligence Platform**) inside a transaction only when the table is empty.
- You can also run the seed script manually from `backend/`:
  ```bash
  npm run seed
  ```

## API Documentation

### `GET /api/health`
Verifies Express server availability and SQLite connectivity.

**Response (`200 OK`):**
```json
{
  "status": "ok",
  "database": "connected",
  "timestamp": "2026-12-21T17:45:00.000Z"
}
```

### `GET /api/projects`
Returns all project records ordered by `id`, with `technologies` deserialized as a JSON array.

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
      "created_at": "2026-12-21 17:43:08"
    }
  ],
  "count": 2
}
```

## Troubleshooting

- **Projects panel shows a connection error:** Ensure the Express backend is running on port `5000` (`cd backend && npm run dev`) so Vite's `/api` proxy can reach `/api/projects`.
- **`node:sqlite` module not found:** Upgrade to **Node.js 22.5+** (verify with `node -v`).
- **PowerShell blocks `npm` scripts (`UnauthorizedAccess`):** Run `npm.cmd` instead of `npm` in Windows PowerShell (for example `npm.cmd run dev`).
- **Port `5000` or `5173` already in use:** Stop the existing process or update `PORT` in `backend/.env` and matching `target` in `vite.config.js`.
