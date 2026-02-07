# ============================================================
# DIFF API — Diff Session Routes
# Stages 2-3: ASSESS STATE + COMPUTE DIFF
# ============================================================

from uuid import UUID

from fastapi import APIRouter, HTTPException

from app.models.schemas import (
    CreateDiffRequest,
    DiffSessionResponse,
    DiffSummaryResponse,
    GapScoreResponse,
    GenerateBuildPathRequest,
    BuildProjectResponse,
)

router = APIRouter()


@router.post("/", response_model=DiffSessionResponse)
async def create_diff(request: CreateDiffRequest):
    """Create a new diff session."""
    raise HTTPException(status_code=501, detail="Not yet implemented")


@router.get("/", response_model=list[DiffSummaryResponse])
async def list_diffs():
    """List all diff sessions with summary stats."""
    raise HTTPException(status_code=501, detail="Not yet implemented")


@router.get("/{diff_id}", response_model=DiffSummaryResponse)
async def get_diff(diff_id: UUID):
    """Get full diff session with gaps and projects."""
    raise HTTPException(status_code=501, detail="Not yet implemented")


@router.post("/{diff_id}/analyze", response_model=list[GapScoreResponse])
async def analyze_diff(diff_id: UUID):
    """Trigger AI gap analysis for this diff session."""
    # TODO: Implement
    # 1. Fetch diff session + target competencies
    # 2. Build user profile from self_assessment, github_data, resume_data
    # 3. Call llm_service.analyze_gaps()
    # 4. Save GapScore records
    # 5. Update session status to 'active'
    raise HTTPException(status_code=501, detail="Not yet implemented")


@router.get("/{diff_id}/gaps", response_model=list[GapScoreResponse])
async def get_gaps(diff_id: UUID):
    """Get all gap scores for a diff session."""
    raise HTTPException(status_code=501, detail="Not yet implemented")


@router.post("/{diff_id}/generate-path", response_model=list[BuildProjectResponse])
async def generate_build_path(diff_id: UUID, request: GenerateBuildPathRequest):
    """Generate AI-powered build path to close gaps."""
    # TODO: Implement
    # 1. Fetch gap scores for session
    # 2. Call llm_service.generate_build_path()
    # 3. Save BuildProject records
    # 4. Return generated projects
    raise HTTPException(status_code=501, detail="Not yet implemented")
