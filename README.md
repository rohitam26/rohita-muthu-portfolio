# Rohita Muthu — Cosmic Portfolio

Hi, I'm **Rohita Muthu**, a B.Tech Artificial Intelligence and Machine Learning undergraduate at **Rajalakshmi Engineering College, Chennai** (graduating in 2028). I'm interested in backend engineering, machine learning, LLM engineering, retrieval-augmented generation (RAG), and applied AI systems—focused on building intelligent systems and reliable software.

This repository contains my interactive, astrophotography-inspired personal portfolio built with **React** and **Vite**.

## Features

- **Big Bang Opening Sequence:** Restrained deep-space canvas sequence transitioning smoothly into the interactive star chart, with **Skip Intro**, `sessionStorage` persistence, and `prefers-reduced-motion` support.
- **Deep-Field Astronomical Canvas:** Procedural multi-depth spectral starfield, distant spiral and elliptical galaxies, interstellar dust formations, diffraction-spike foreground stars, and optical pointer/camera parallax.
- **Star-Based Navigation:** Seven interactive celestial destinations (`01 About Me`, `02 Education`, `03 Skills`, `04 Projects`, `05 Experience`, `06 Achievements`, `07 Contact`) with hover previews, camera slew transitions, illuminated constellation vectors, keyboard navigation, and accessible slide-over dossiers.

## Tech Stack

- React 19
- Vite 8
- HTML5 Canvas & CSS3
- Oxlint

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run lint checks
npm run lint

# Build for production
npm run build
```

## Project Structure

```text
├── public/
│   └── images/
│       └── rohita.webp
├── src/
│   ├── components/
│   │   ├── panels/
│   │   ├── BigBangIntro.jsx
│   │   ├── CosmicCanvas.jsx
│   │   ├── PortraitCore.jsx
│   │   ├── SectionPanel.jsx
│   │   └── StarMap.jsx
│   ├── data/
│   │   └── universeData.js
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```
