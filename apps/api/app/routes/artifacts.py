# ============================================================
# DIFF API — Artifact Routes
# Published outputs from build projects
# ============================================================

from uuid import UUID

from fastapi import APIRouter, HTTPException

from app.models.schemas import (
    CreateArtifactRequest,
    ArtifactResponse,
)

router = APIRouter()


@router.post("/", response_model=ArtifactResponse)
async def create_artifact(request: CreateArtifactRequest):
    """Create a new artifact (published output)."""
    raise HTTPException(status_code=501, detail="Not yet implemented")


@router.get("/", response_model=list[ArtifactResponse])
async def list_artifacts():
    """List all artifacts for the current user."""
    raise HTTPException(status_code=501, detail="Not yet implemented")


@router.get("/portfolio/{user_id}", response_model=list[ArtifactResponse])
async def get_portfolio(user_id: UUID):
    """Get public portfolio for a user (published artifacts only)."""
    raise HTTPException(status_code=501, detail="Not yet implemented")
