# ============================================================
# DIFF API — Build Project Routes
# Stage 4-5: BUILD PATH + TRACK & SHIP
# ============================================================

from uuid import UUID

from fastapi import APIRouter, HTTPException

from app.models.schemas import (
    BuildProjectResponse,
    UpdateProjectRequest,
)

router = APIRouter()


@router.get("/{project_id}", response_model=BuildProjectResponse)
async def get_project(project_id: UUID):
    """Get a build project with details."""
    raise HTTPException(status_code=501, detail="Not yet implemented")


@router.patch("/{project_id}", response_model=BuildProjectResponse)
async def update_project(project_id: UUID, request: UpdateProjectRequest):
    """Update project status."""
    raise HTTPException(status_code=501, detail="Not yet implemented")


@router.post("/{project_id}/complete", response_model=BuildProjectResponse)
async def complete_project(project_id: UUID):
    """Mark project as completed and trigger gap score update."""
    # TODO: Implement
    # 1. Update project status to 'completed'
    # 2. Set completed_at
    # 3. Re-evaluate related gap scores
    # 4. Record gap score history
    raise HTTPException(status_code=501, detail="Not yet implemented")
