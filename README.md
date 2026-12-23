# Hariharan M — Portfolio Website

A modern, responsive personal portfolio built with **React 19** and **Vite 8**, showcasing full-stack **.NET / ASP.NET Core**, **React.js**, **SQL Server / PostgreSQL**, and **Microsoft Azure** engineering experience.

## Features

- **Dark / Light Theme** with instant initialization (no theme flash) and `localStorage` persistence
- **Interactive Multi-Mode Particle Background** (`Google Antigravity`, `Neural Network`, `Fluid Stardust`, `Cyber Matrix`, or `Plain`) with slow, balanced spreading physics
- **Centralized Portfolio Data** (`src/data/portfolioData.js`) with automatic career tenure and experience calculation
- **Core Capabilities Bento Grid** highlighting backend, frontend, cloud/data, and DevOps strengths
- **Rich Project Showcase** with CSS-crafted architecture previews, flow diagrams, dynamic category filtering, and expandable details
- **Searchable & Filterable Skills Matrix** distinguishing core expertise from working knowledge & tooling
- **Education & Credentials** with interactive reload skeleton shimmer animation
- **Direct Contact Hub & Message Composer** with one-click copy buttons, pre-filled email launcher, and direct PDF resume download
- **Accessible & Responsive** with keyboard navigation, `Escape` handling, skip-to-content link, `prefers-reduced-motion` support, and OpenGraph / JSON-LD metadata

## Scripts

```bash
npm run dev            # Start local development server
npm run build          # Create production build in dist/
npm run preview        # Preview the production build locally
npm run lint           # Run Oxlint checks
npm run update-resume  # Regenerate public/Hariharan_M_Resume.pdf from DOCX (Windows + Word)
```

## Project Structure

```text
src/
├── assets/              # Profile photo and static assets
├── components/          # Modular UI sections and interactive widgets
├── data/                # Centralized portfolio data and date helpers
├── hooks/               # IntersectionObserver scroll-reveal hook
├── App.jsx              # Application layout and state orchestration
├── index.css            # Design system, themes, animations, and responsive styles
└── main.jsx             # React entry point
```
