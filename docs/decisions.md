# Architecture & Implementation Decisions

Record of architectural and design decisions made during development.

## ADR-001: Tailwind CSS v4 Theme Token Configuration
- **Date:** 2026-11-29
- **Context:** CODETOON design language specifies a dark developer palette (background `#0A0E1A`, panels `#121829`/`#1A2236`, border `#263049`, cyan `#3DD9C5`, amber `#FFB547`, violet `#B3A9FF`, error coral `#FF6B6B`) and fonts (Space Grotesk, Inter, JetBrains Mono).
- **Decision:** Use Tailwind CSS v4's `@theme` directive in `frontend/src/index.css` to expose design tokens as standard Tailwind utilities (`bg-codetoon-bg`, `text-codetoon-cyan`, `font-mono`, etc.).

## ADR-002: Modular Single-Page Application (SPA) Routing Shell
- **Date:** 2026-11-29
- **Context:** M0 requires a navigation shell with empty placeholder pages for the 10 target pages (Home, Dashboard, Studio, Detective, Arena, Mentor, WhatIf, Achievements, Profile, Settings).
- **Decision:** Use `react-router-dom` with a persistent sidebar layout and active page highlighting.

## ADR-003: FastAPI Backend Organization
- **Date:** 2026-11-29
- **Context:** Backend needs `/api/health` and clean modular router separation for future API endpoints (`/api/execute`, `/api/challenges`, etc.).
- **Decision:** Structure backend with `backend/main.py` mounting routers from `backend/api/`, with `/api/health` in `backend/api/health.py` and CORS middleware configured for Vite frontend (`http://localhost:5173`).
