from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.api.health import router as health_router

app = FastAPI(
    title="CODETOON API",
    description="Multi-language execution tracer and 3D learning platform",
    version="0.1.0",
)

# Enable CORS for local frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router, prefix="/api", tags=["health"])


@app.get("/")
def root():
    return {
        "name": "CODETOON API",
        "health": "/api/health",
        "docs": "/docs",
    }
