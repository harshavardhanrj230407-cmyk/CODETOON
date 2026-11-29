# CODETOON MASTER PROMPT (for Antigravity IDE)

Paste this whole file as the first message of your Antigravity agent, and save a copy in the repo as `docs/MASTER_PROMPT.md`. Then drive the work one milestone at a time (see "How to run this" at the end).

---

## 0. Your role

You are the lead engineer building **CODETOON**, a multi-language learning platform that runs real code, records a verified execution trace, and replays it as an interactive **anime-style 3D world**. It also explains errors visually, teaches data structures and OOP, and has a LeetCode-style practice arena with XP, ranks and badges.

Build it milestone by milestone. After each milestone: run the tests and linters, commit, and report what works, what is missing and what you need from me. Never start the next milestone until I say so.

## 1. Verified starting point (do not assume more than this)

Repository: `https://github.com/harshavardhanrj230407-cmyk/CODETOON`, branch `develop`. Local path on my Windows machine: `C:\dev\CODETOON` (not the OneDrive copy). My shell is **PowerShell**. Use PowerShell-compatible commands (`mkdir a, b`, `New-Item`, `.venv\Scripts\activate`), not bash-only syntax.

What exists today:
- `frontend/`: Vite 8 + React 19 + TypeScript 7 scaffold. Installed but unused: three, @react-three/fiber, @react-three/drei, zustand, gsap, framer-motion, @monaco-editor/react, react-router-dom, tailwindcss 4 (wired into `vite.config.ts` and `src/index.css`), vitest, @testing-library/react. Linter is **oxlint** (`npm run lint`). Still contains the default Vite demo UI (`App.tsx`, `App.css`, `assets/`).
- `backend/`: empty (only `.gitkeep`). No FastAPI app, no virtual environment committed.
- `docs/` and `fixtures/`: empty (`.gitkeep`).
- Root `.gitignore` exists. **No** `AGENTS.md`, README, CI, `.env.example`, tests or Docker files yet.

Do not rewrite or reinstall the existing scaffold. Extend it. Keep `develop` as the integration branch and do each milestone on `feat/<name>` branches merged by pull request.

## 2. Golden rules (non-negotiable)

1. **Animations are driven only by real trace events.** Never invent values, steps or outputs to make a scene look good. If a construct is unsupported, mark it visibly as "not visualized yet".
2. **User code never runs inside the FastAPI process.** It runs only in an isolated sandbox (section 6).
3. **The AI explains, it never executes.** AI output and execution results are stored and displayed separately. The AI gets no tool that can run code.
4. **Contract first.** The trace schema in `docs/trace_schema.md` is the source of truth. Backend (Pydantic) and frontend (TypeScript) types must match it. Changes go through a version bump.
5. **Every feature ships with tests.** Golden fixtures live in `/fixtures`.
6. **Stay in scope.** Edit only the files a milestone needs. Ask before deleting anything or changing dependencies in a major way.
7. **No secrets in git.** API keys go in `.env` (ignored). Provide `.env.example`.
8. **Original art only.** The anime style is original. Do not copy or imitate any existing character, mascot, logo or show.
9. **Be honest in the UI and docs.** Do not claim a language, concept or feature works until it is tested.

## 3. Product summary

- **Studio:** Monaco editor, run, then replay in 3D with play, pause, step forward/back, scrub, speed, restart, jump-to-event. Variable inspector (name, type, value, previous value, history) and memory view (stack frames, globals, heap, references).
- **Detective:** error visualization. For every error the world stops at the failing line, the character reacts, and a panel shows what happened, why, the variable state before failure, and a fix. Covers syntax, runtime and logical errors (logical needs tests or expected output) and memory errors in languages that have them.
- **Concept packs:** data structures (array, linked list, stack, queue, tree/BST, graph, hash map, heap), algorithms (sorting, searching, recursion, dynamic programming, greedy, backtracking, Big-O from real step counts), OOP (class, object, inheritance, polymorphism, encapsulation, abstraction), core (variables, conditions, loops, functions, pointers/references, stack vs heap, exceptions, async/threads).
- **Arena (LeetCode-style):** problem statements with examples and constraints, public and hidden tests, verdicts, XP, ranks, badges, streaks, leaderboards, contests, and a **Visualize My Solution** button that opens the submission in Studio.
- **AI Mentor:** trace-grounded explanations, progressive hints, complexity explanation, recommendations, multilingual (English, Hindi, Kannada), works offline in a deterministic fallback mode.
- **What If:** run two programs, show two worlds side by side and a comparison table.
- **Languages:** one normalized trace format with **language adapters**. Phase 1: Python, then JavaScript, then C. Later: C++, Java, TypeScript, C#, Go, Rust and more. Never claim a language before its adapter passes its tests.

## 4. Design language

Dark premium developer-tool UI around a playful anime-style 3D scene. A mockup exists; match its feel.

- Colors: background `#0A0E1A`, panels `#121829` and `#1A2236`, lines `#263049`, text `#E8ECF6`, muted `#B4BED4`, cyan `#3DD9C5`, amber `#FFB547`, violet `#B3A9FF`, error coral `#FF6B6B`.
- Fonts: Space Grotesk (headings), Inter (text), JetBrains Mono (code).
- Characters: glossy cel-shaded rounded bodies, big expressive eyes with highlights, blush, outlines. Colour = variable identity (cyan, violet, amber cycle). Emotions carry state: success (big smile), running (neutral), waiting (flat mouth), error (coral body, slanted brows, sweat drop).
- 3D implementation: React Three Fiber + Drei. Start with **procedural** characters (rounded boxes/spheres with `MeshToonMaterial`, outline pass, soft contact shadows, gentle bobbing, subtle bloom). Blender `.glb` models come later; do not let art block the engine.
- Accessibility: keyboard control for every playback action, captions for every step, reduced-motion mode, colour-blind-safe pairs (do not rely on colour alone), performance mode (no shadows, low poly). Target 60 FPS on an ordinary student laptop.
- Visual metaphors: variable = character with name tag and value badge; condition = two paths, only the taken one glows; loop = conveyor carrying iteration badges; function = a room (call walks in, return walks out with value); array = numbered lockers; stack = tower; queue = line at a counter; linked list = characters holding hands; tree = growing tree; graph = map with glowing edges; hash map = buckets; heap = pyramid; class = blueprint machine, object = spawned character, inheritance = family link; recursion = nested rooms; pointer = glowing link; exception = error wall with the character reacting.

## 5. Target architecture

```
backend/
  main.py
  api/            routes: execute, challenges, learning, auth, mentor
  execution/      manager.py, sandbox.py, limits.py, output_handler.py
  language_adapters/
    base.py       LanguageAdapter interface
    python/  javascript/  c/  ...
  trace_engine/   events.py, normalizer.py, validator.py, timeline.py, snapshots.py
  debugger/       syntax.py, runtime.py, logical.py
  ai/             provider.py, mentor.py, grounding.py, offline.py
  arena/          problems/, evaluator.py, scoring.py, leaderboard.py
  database/       models, migrations (SQLite now, PostgreSQL later)
  tests/
frontend/src/
  pages/          Home, Dashboard, Studio, Detective, Arena, Mentor, WhatIf, Achievements, Profile, Settings
  components/     editor, layout, panels, common
  three/          scenes, characters, objects, animations, materials
  animation_engine/  event_mapper.ts, timeline.ts, animation_controller.ts
  stores/  services/  hooks/  types/
fixtures/         programs/*.py|js|c  and  *.trace.json  (hand-verified)
docs/             trace_schema.md, api.md, architecture.md, visual_language.md, MASTER_PROMPT.md
```

Language adapter interface (backend/language_adapters/base.py):
- `id`, `display_name`, `file_extension`, `capabilities` (which event types and concepts it supports)
- `check_syntax(source) -> list[Diagnostic]`
- `run_traced(source, stdin, limits) -> RawTrace` (runs inside the sandbox)
- the normalizer turns `RawTrace` into the common trace.

## 6. Sandbox and security requirements

I am on Windows, so Python's `resource` module is not available. Therefore:
- Run user code in **Docker**: non-root user, `--network none`, `--read-only` root filesystem with a small tmpfs, `--memory`, `--cpus`, `--pids-limit`, a hard timeout, no mounted host paths except a throwaway temp dir, and cleanup after every run.
- Caps: max source size, max stdin size, max stdout bytes, **max trace events (default 10,000)**, max repr length per value (default 200 chars), max recursion depth, max collection items shown (default 50). When a cap is hit, stop cleanly and return a `truncated` flag, never crash.
- Provide a clearly named dev-only fallback runner (`CODETOON_UNSAFE_LOCAL=1`, default **off**, refuses to start when `ENV=production`) for machines without Docker. Log a loud warning when it is used.
- Rate limiting and request size limits on `/api/execute`. Never `eval`/`exec` user code in the API process.
- Tests must include: infinite loop, huge output, fork bomb attempt, file read of host paths, network attempt, memory blow-up, deep recursion, very long lines. All must be stopped safely.
- The AI provider layer can never trigger execution.

## 7. Trace schema v1 (draft; finalize in M1, then freeze)

A trace is:

```json
{
  "schema_version": 1,
  "language": "python",
  "source_hash": "sha256:...",
  "truncated": false,
  "events": [ { "step": 0, "type": "PROGRAM_STARTED", "line": null, "frame_id": 0, "data": {} } ],
  "snapshots": [ { "step": 0, "frames": [], "globals": {}, "heap": {}, "output": "" } ],
  "stdout": "",
  "error": null,
  "meta": { "duration_ms": 0, "event_count": 0 }
}
```

Event types (extend per language but keep these common ones): `PROGRAM_STARTED`, `LINE_EXECUTED`, `VARIABLE_CREATED`, `VARIABLE_UPDATED`, `CONDITION_CHECKED` (expression, result), `LOOP_STARTED`, `LOOP_ITERATION` (index, loop var), `LOOP_ENDED`, `FUNCTION_CALLED` (name, args, new frame), `FUNCTION_RETURNED` (value), `COLLECTION_UPDATED` (kind, index/key, old, new), `OBJECT_CREATED` (class, id), `REFERENCE_SET` (from, to), `MEMORY_ALLOCATED`, `MEMORY_RELEASED`, `OUTPUT`, `INPUT_REQUESTED`, `ERROR_OCCURRED` (category, type, message, line, column), `PROGRAM_FINISHED`.

Values use a tagged form: `{ "kind": "int|float|str|bool|none|list|dict|set|tuple|object|ref|function", "repr": "10", "id": "optional heap id", "items": [...] }`.

Rules: steps are contiguous from 0; every event type is known; every `frame_id` is open when used; `snapshots` allow instant rewind (never "undo" animations, jump to the stored state and replay forward). A validator checks all of this and the tests use it on every fixture.

## 8. API contract (draft; finalize in M1)

- `POST /api/execute` body `{ language, source, stdin?, mode? }` returns the trace above. Errors always return a trace with `error` set when the program ran, or an HTTP error only for infrastructure problems.
- `POST /api/check` syntax diagnostics only.
- `POST /api/detective/analyze` trace plus optional tests returns the error explanation structure.
- `GET /api/challenges`, `GET /api/challenges/{id}`, `POST /api/challenges/{id}/submit`
- `GET /api/leaderboard`, `GET /api/me/progress`
- `POST /api/mentor/ask` body `{ question, trace_id | trace, language_of_answer }` returns text plus cited step numbers.
- `POST /api/whatif/compare` two sources returns two traces plus a comparison table.
- `GET /api/health`

## 9. Milestones

For every milestone: write tests first, implement, run `pytest`, `npm run lint`, `npm run build` and `npm test`, update docs, commit with conventional commits, and open a PR to `develop`.

**M0 Repository foundations.** Create `AGENTS.md` (summarize sections 2, 5, 6 and the commands), `README.md` (what it is, setup in under 5 commands, status table), `.env.example`, `.github/workflows/ci.yml` (backend tests, frontend lint, build, tests), backend scaffold (`main.py` with `/api/health`, `requirements.txt`, pytest config, ruff config), vitest config, remove the Vite demo UI, set up routing shell with empty pages and the design tokens (Tailwind theme) and fonts. Done when: CI is green, both apps start, `/api/health` returns ok, the shell navigates between pages.

**M1 Contract.** Write `docs/trace_schema.md`, `docs/api.md`, Pydantic models, TypeScript types, a JSON Schema export, and the trace validator. Hand-write and verify `fixtures/` for: variables, arithmetic, if/else, for loop, while loop, nested loops, function call/return, recursion (factorial), list operations, string operations, input(), runtime error (IndexError), syntax error. Done when: validator passes every fixture and rejects broken ones.

**M2 Python sandbox and tracer.** Docker image, sandbox manager, limits, Python adapter using `sys.settrace` plus an AST pass to label loops and conditions, locals diffing for variable events, stdout/stdin handling, error capture with line and column. Done when: all fixtures reproduce exactly, and every security test in section 6 passes.

**M3 Normalizer, snapshots and execute API.** Normalize raw trace, build snapshots, enforce caps and truncation, expose `/api/execute` and `/api/check`, add rate limiting. Done when: end-to-end API tests pass for all fixtures.

**M4 Studio shell.** Layout: editor left, 3D centre, inspector right, timeline + console bottom. Monaco with Python language and error markers. Zustand playback store (`events`, `snapshots`, `currentStep`, `isPlaying`, `speed`) that every panel reads from. Playback controls, keyboard shortcuts, timeline scrubbing, variable inspector with history, memory view, console and input box. Works on fixtures first (offline), then live API. Done when: I can write code, run it, and step forward and back with all panels in sync.

**M5 3D engine v1.** Event mapper (pure, unit-tested) from events to animation commands, animation controller with GSAP timelines, procedural anime-toon characters, variable, condition, loop, function-room and array visuals, camera that follows the active line, per-step caption. Performance and reduced-motion modes. Done when: the five core visuals play correctly on all fixtures and rewind works by snapshot jump.

**M6 Detective (error visualization).** Syntax errors via adapter diagnostics with line/column highlight, runtime errors with error-wall scene and reacting character, state-before-failure panel, "why" and "fix" explanation (deterministic templates for common exceptions first, AI optional), logical errors via tests/expected output with diff and divergence point, breakpoints, variable watch, accept/reject fix with replay and before/after comparison. Done when: the IndexError, ZeroDivision, NameError, TypeError, RecursionError and a syntax-error fixture each show a correct visualization.

**M7 Concept packs.** Extend the tracer and visuals for: stack, queue, linked list, tree/BST, graph (BFS/DFS), hash map, heap; sorting (bubble, insertion, merge, quick), binary search, recursion rooms, DP table; OOP (class, object, inheritance, polymorphism, encapsulation). Each pack needs fixtures and tests. Where tracing a structure from arbitrary code is ambiguous, say so in the UI instead of guessing. Done when: each pack has at least one verified example program.

**M8 AI Mentor and What If.** Provider abstraction (env-configured, swappable), prompt = rules + code + trace summary + question, response must cite step numbers, a **grounding check** that flags any value or line the AI mentions that is not in the trace, progressive hint ladder (3 levels), complexity explanation from real step counts, multilingual replies, deterministic offline mode when no key. What If: run two sources, side-by-side scenes, comparison table (output, steps, iterations, peak memory). Done when: tests prove grounding flags a fabricated value and offline mode works.

**M9 Arena.** Problem format (YAML/JSON): id, title, statement, difficulty, topics, constraints, examples, public tests, hidden tests, starter code per language, time and memory limits, editorial. Judge reuses the sandbox, compares output, returns verdicts (Accepted, Wrong Answer, Runtime Error, Time Limit, Compile/Syntax Error) and runtime stats. At least **20 problems** across variables, conditions, loops, functions, recursion, arrays, strings, searching, sorting, stack/queue, linked list, trees, graphs, OOP. XP per difficulty, levels, ranks (Rookie, Apprentice, Coder, Wizard, Master, Grandmaster), badges (First Run, Loop Master, Bug Hunter, Recursion Ranger, 7-Day Streak, Perfect Score, Contest Winner, Visualizer and more), daily streak, global/weekly leaderboards, daily challenge, contest mode. Accounts: start with simple email/password or guest + local profile, secure password hashing, sessions, rate limits. **Visualize My Solution** sends a submission to Studio. Done when: submit, verdict, XP, rank-up and badge flows work end to end with tests.

**M10 Product pages.** Landing page with a short anime-style 3D hero loop, Dashboard (progress, weak topics, next recommendation), Achievements, Profile, Settings (language, theme, accessibility, performance mode), Learning Paths (structured lessons with Predict-the-output and fill-the-code exercises), shareable replay links, PDF execution report export.

**M11 More languages.** JavaScript adapter (Node inspector), then C (debugger-based, real pointer/memory visuals), then C++ and Java if time. Each adapter must pass the shared fixture suite plus language-specific tests, and declare its `capabilities`. Language switching in Studio and Arena. Done when: the same 3D engine plays traces from at least two languages unchanged.

**M12 Hardening and launch.** Security review of the sandbox, load and performance tests on a mid-range laptop, accessibility audit, error monitoring, PostgreSQL migration path, Docker Compose for local and production, deployment (frontend on a static host, backend on a VM where Docker is available), seed data, README with GIFs and architecture diagram, pitch demo script, and a **recorded backup demo video** plus an offline demo mode that replays bundled traces without the backend.

## 10. Test requirements

- Backend: pytest for tracer, normalizer, validator, sandbox security, API, Detective, Arena judge, grounding check.
- Frontend: vitest for event mapper, stores, timeline math; component tests for key panels; a smoke test that renders the Studio with a fixture.
- Property: for every fixture, replaying events up to step N equals `snapshots[N]`.
- AI explanation tests: explanations may only cite steps and values present in the trace.
- Performance: a 10,000-event trace stays interactive; report FPS notes in `docs/performance.md`.

## 11. Demo journey the product must support (hackathon)

Open Studio, write a program with variables, a loop and a condition, run it, watch the anime 3D world, pause and rewind, inspect variables and memory, introduce a bug, see Detective explain it visually, ask the Mentor (including in Hindi), fix and replay, open Arena, solve a related problem, earn a badge, click Visualize My Solution. This end-to-end flow must be reliable before any extra feature.

## 12. How you must work

1. Start by reading `AGENTS.md` (create it in M0), this file and `docs/`. Restate the milestone plan in 10 lines before coding.
2. Work in small commits (`feat(trace): emit LOOP_ITERATION`). One branch per milestone. Never push to `main`.
3. Run all checks yourself and show the results. Fix failures; do not hide or skip tests.
4. When requirements are ambiguous, make the most reasonable choice, record it in `docs/decisions.md`, and continue. Ask me only for decisions that are hard to undo (data model changes, dropping a feature, paid services).
5. Keep a `docs/STATUS.md` table (feature, status, tests, known limits) updated every milestone so the README never overclaims.
6. At the end of each milestone, print: what changed, how to run it, test results, known issues, and the exact next milestone.

Begin with **M0** only.

---

## How to run this (for you, not the agent)

1. Make sure Antigravity is opened on `C:\dev\CODETOON` (not the OneDrive copy) and Docker Desktop is installed and running (needed for M2).
2. Paste this file as the first message. Save it to `docs/MASTER_PROMPT.md` once M0 creates the folder structure.
3. After each milestone, review the diff and the test output, merge the PR, then send: `Proceed to M<next>. Re-read AGENTS.md and docs/STATUS.md first.`
4. If the agent drifts, reply: `Stop. Re-read section 2 (golden rules) of docs/MASTER_PROMPT.md and revert anything that violates it.`
5. Use Copilot in VS Code for small edits and reviews, and keep one agent per branch so two tools never edit the same files.
6. Suggested order if time is short: M0, M1, M2, M3, M4, M5, M6, then M9 (small), then M8. Skip M7 and M11 until after the idea is selected.
