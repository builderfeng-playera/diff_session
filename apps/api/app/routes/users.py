# ============================================================
# DIFF API — User Routes
# ============================================================

from fastapi import APIRouter, HTTPException

router = APIRouter()


@router.get("/me")
async def get_current_user():
    """Get current user profile."""
    raise HTTPException(status_code=501, detail="Not yet implemented")


@router.patch("/me")
async def update_current_user():
    """Update current user profile."""
    raise HTTPException(status_code=501, detail="Not yet implemented")


@router.post("/me/assess")
async def submit_self_assessment():
    """Submit self-assessment data for gap analysis."""
    raise HTTPException(status_code=501, detail="Not yet implemented")
