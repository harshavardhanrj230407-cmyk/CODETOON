# CODETOON 🎬✨

**CODETOON** is an interactive multi-language code visualization platform that executes real user code, extracts verified execution traces, and visualizes runtime behavior inside an anime-style 3D world. It includes interactive debugging (Detective), concept visualizations, and a gamified LeetCode-style practice Arena.

---

## 🚀 Quick Setup (Under 5 Commands)

```powershell
# 1. Clone repository and navigate to root
git clone https://github.com/harshavardhanrj230407-cmyk/CODETOON.git; cd CODETOON

# 2. Setup environment configuration
Copy-Item .env.example .env

# 3. Setup and start Backend
pip install -r backend/requirements.txt
uvicorn backend.main:app --reload --port 8000

# 4. Setup and start Frontend (in a separate terminal)
cd frontend; npm install; npm run dev
```

Visit the app at `http://localhost:5173`. Backend API docs are available at `http://localhost:8000/docs`.

---

## 📊 Milestone Status

| Milestone | Description | Status | Tests |
| :--- | :--- | :--- | :--- |
| **M0** | Repository Foundations & Routing Shell | 🔄 In Progress | Pytest + Vitest + Oxlint |
| **M1** | Contract (Schema, Validator, Golden Fixtures) | ⏳ Pending | Schema tests |
| **M2** | Python Sandbox & AST Tracing Engine | ⏳ Pending | Security & execution tests |
| **M3** | Normalizer, Snapshots & API Endpoints | ⏳ Pending | API contract tests |
| **M4** | Studio Shell (Monaco + Zustand + Inspector) | ⏳ Pending | Playback & UI tests |
| **M5** | 3D Anime Animation Engine v1 | ⏳ Pending | Event mapper & 3D tests |
| **M6** | Detective (Error Visualization & Fixes) | ⏳ Pending | Error diagnostic tests |
| **M7** | Concept Packs (DSA & OOP) | ⏳ Pending | Concept suite |
| **M8** | Grounded AI Mentor & What-If Comparison | ⏳ Pending | Grounding & offline tests |
| **M9** | Practice Arena (LeetCode-style & Gamification) | ⏳ Pending | Judge & scoring tests |
| **M10** | Product Pages & Learning Paths | ⏳ Pending | E2E flow tests |
| **M11** | Multi-Language Adapters (JS, C) | ⏳ Pending | Multi-language fixtures |
| **M12** | Hardening, Performance & Launch | ⏳ Pending | Security audit & benchmarks |

See [docs/STATUS.md](docs/STATUS.md) for detailed feature tracking and known limits.

---

## 🎨 Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Three.js / React Three Fiber, Monaco Editor, Zustand, GSAP, Framer Motion.
- **Backend:** Python 3.13+, FastAPI, Pydantic v2, Uvicorn, Pytest.
- **Isolation & Security:** Docker container sandbox with read-only filesystems, strict resource limits, and network isolation.
- **Code Quality:** Oxlint, Ruff, Vitest, Pytest.
