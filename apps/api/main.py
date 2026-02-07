# ============================================================
# DIFF API — Main Application Entry Point
# ============================================================

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routes import targets, diffs, projects, artifacts, users


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("🚀 DIFF API starting up...")
    yield
    # Shutdown
    print("👋 DIFF API shutting down...")


app = FastAPI(
    title="DIFF API",
    description="Close the gap between where you are and where you need to perform.",
    version="0.1.0",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(targets.router, prefix="/api/v1/targets", tags=["targets"])
app.include_router(diffs.router, prefix="/api/v1/diffs", tags=["diffs"])
app.include_router(projects.router, prefix="/api/v1/projects", tags=["projects"])
app.include_router(artifacts.router, prefix="/api/v1/artifacts", tags=["artifacts"])
app.include_router(users.router, prefix="/api/v1", tags=["users"])


@app.get("/health")
async def health():
    return {"status": "ok", "service": "diff-api"}
