# AGENTS.md — CODETOON Agent Guidelines

## 1. Golden Rules (Non-Negotiable)

1. **Animations are driven only by real trace events.** Never invent values, steps, or outputs. If a construct is unsupported, mark it visibly as "not visualized yet".
2. **User code never runs inside the FastAPI process.** It executes only inside an isolated sandbox (Docker or dev fallback).
3. **The AI explains, it never executes.** AI outputs and execution results are strictly separated. The AI has zero tools to run code.
4. **Contract first.** The trace schema (`docs/trace_schema.md`) is the single source of truth. Backend (Pydantic) and frontend (TypeScript) types must strictly match.
5. **Every feature ships with tests.** Hand-verified fixtures live in `/fixtures`.
6. **Stay in scope.** Edit only files needed for the current milestone. Ask before deleting or drastically altering dependencies.
7. **No secrets in git.** Secrets live in `.env` (gitignored). Provide and maintain `.env.example`.
8. **Original art only.** The anime style is original. Never imitate or copy trademarked characters or logos.
9. **Be honest in UI and docs.** Never claim a language, feature, or concept works until thoroughly tested.

## 2. Target Architecture

```
backend/
  main.py             FastAPI application entry point
  api/                Routes: execute, challenges, learning, auth, mentor, health
  execution/          manager.py, sandbox.py, limits.py, output_handler.py
  language_adapters/  base.py (LanguageAdapter interface), python/, javascript/, c/
  trace_engine/       events.py, normalizer.py, validator.py, timeline.py, snapshots.py
  debugger/           syntax.py, runtime.py, logical.py
  ai/                 provider.py, mentor.py, grounding.py, offline.py
  arena/              problems/, evaluator.py, scoring.py, leaderboard.py
  database/           models, migrations (SQLite now, PostgreSQL later)
  tests/              pytest test suites
frontend/src/
  pages/              Home, Dashboard, Studio, Detective, Arena, Mentor, WhatIf, Achievements, Profile, Settings
  components/         editor, layout, panels, common
  three/              scenes, characters, objects, animations, materials
  animation_engine/   event_mapper.ts, timeline.ts, animation_controller.ts
  stores/             Zustand state stores (playback, editor, arena, etc.)
  services/           API clients
  hooks/              React hooks
  types/              TypeScript types matching schema
fixtures/             programs/*.py|js|c and *.trace.json (verified golden traces)
docs/                 trace_schema.md, api.md, architecture.md, visual_language.md, MASTER_PROMPT.md, STATUS.md, decisions.md
```

## 3. Sandbox & Security Requirements

- **Windows Environment:** `resource` module is unavailable. User code runs inside isolated Docker containers:
  - Non-root user, `--network none`, `--read-only` root filesystem with small tmpfs.
  - Resource constraints: `--memory`, `--cpus`, `--pids-limit`, hard execution timeouts.
  - Throwaway temporary directory; cleanup after every run.
- **Caps & Boundaries:**
  - Max trace events: default 10,000.
  - Max repr length: default 200 chars.
  - Max collection items: default 50.
  - Max source size, stdin size, stdout size.
  - Safe truncation with `truncated: true` flag upon reaching caps; never crash.
- **Dev-only Fallback:**
  - `CODETOON_UNSAFE_LOCAL=1` (default OFF, blocked when `ENV=production`) for machines without Docker. Emits loud warnings.
- **Safety Tests:**
  - Infinite loop, huge output, fork bomb attempts, unauthorized filesystem access, network access attempts, memory blow-up, deep recursion, long lines. All must terminate safely.
- **AI Isolation:** The AI provider layer can never trigger code execution.

## 4. Commands & Development Workflows

PowerShell is the target shell on Windows. Always use PowerShell syntax.

### Backend Commands
- Create virtual environment: `python -m venv .venv`
- Activate virtual environment: `.venv\Scripts\Activate.ps1`
- Install dependencies: `pip install -r backend/requirements.txt`
- Run FastAPI dev server: `uvicorn backend.main:app --reload --port 8000`
- Run backend tests: `pytest backend/tests`
- Run linter/formatting (ruff): `python -m ruff check backend`

### Frontend Commands
- Install packages: `npm install` (inside `frontend/`)
- Start Vite dev server: `npm run dev`
- Run linter (oxlint): `npm run lint`
- Build frontend: `npm run build`
- Run frontend tests (vitest): `npm test`

### Milestone Workflow
1. Develop on `feat/<name>` branches branching from `develop`.
2. Restate plan in 10 lines before coding.
3. Commit with conventional commit messages (`feat:`, `fix:`, `chore:`, `test:`, `docs:`).
4. Verify all tests pass, update `docs/STATUS.md` and `docs/decisions.md`.
5. Open pull request to `develop`.
