# CODETOON Feature Status & Known Limits

Updated after every milestone. Source of truth for product capabilities.

## Milestone Progress

| Milestone | Feature Scope | Status | Test Coverage | Known Limits |
| :--- | :--- | :--- | :--- | :--- |
| **M0** | Repository foundations, CI, FastAPI `/api/health`, routing shell, Tailwind theme tokens | ✅ Done | Pytest (2 tests pass), Vitest (2 tests pass), Vite build clean | Oxlint native binary requires Linux in CI; Smart App Control on Windows 11 blocks local binary |
| **M1** | Trace schema v1, validator, golden fixtures | ⏳ Next | Planned schema validator suite | No execution engine yet |
| **M2** | Python sandbox, AST tracer, security caps | Planned | — | — |
| **M3** | Trace normalizer, snapshots, `/api/execute` | Planned | — | — |
| **M4** | Studio shell, Monaco editor, Zustand store | Planned | — | — |
| **M5** | 3D anime engine, procedural toon characters | Planned | — | — |
| **M6** | Detective error visualization | Planned | — | — |
| **M7** | Concept packs (DSA, Algorithms, OOP) | Planned | — | — |
| **M8** | AI Mentor with grounding, What-If runner | Planned | — | — |
| **M9** | Arena problem judge, scoring, badges | Planned | — | — |
| **M10** | Landing, Dashboard, Profile, Learning Paths | Planned | — | — |
| **M11** | JavaScript and C language adapters | Planned | — | — |
| **M12** | Hardening, benchmarks, offline bundle | Planned | — | — |

## Feature Status Detail (M0 Verified)

### Core Capabilities
- **Backend API:** FastAPI application running with `/api/health` returning `{"status": "ok", "service": "codetoon-backend", "version": "0.1.0"}` and `/` root endpoint.
- **Frontend App:** Responsive multi-page routing shell powered by `react-router-dom` with 10 dedicated pages:
  - `Home` (`/`)
  - `Dashboard` (`/dashboard`)
  - `Studio` (`/studio`)
  - `Detective` (`/detective`)
  - `Arena` (`/arena`)
  - `AI Mentor` (`/mentor`)
  - `What If` (`/whatif`)
  - `Achievements` (`/achievements`)
  - `Profile` (`/profile`)
  - `Settings` (`/settings`)
- **Design Tokens:** Dark developer anime aesthetic configured in Tailwind CSS v4 (`--color-codetoon-bg: #0A0E1A`, panels `#121829`/`#1A2236`, border `#263049`, cyan `#3DD9C5`, amber `#FFB547`, violet `#B3A9FF`, coral `#FF6B6B`) with Space Grotesk, Inter, and JetBrains Mono fonts.
- **Testing & Tooling:**
  - Backend: `pytest` passing all tests.
  - Frontend: `vitest` unit tests passing, `tsc -b` and `vite build` cleanly generating production bundles.
  - CI: `.github/workflows/ci.yml` verifying backend pytest, ruff lint, frontend build, oxlint, and vitest.
