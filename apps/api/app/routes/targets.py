# ============================================================
# DIFF API — Target Context Routes
# Stage 1: DEFINE TARGET
# ============================================================

from uuid import UUID, uuid4
from datetime import datetime

from fastapi import APIRouter, HTTPException, Depends
from supabase import Client

from app.db.client import get_db
from app.models.schemas import (
    CreateTargetRequest,
    TargetContextResponse,
    ParsedTargetData,
    CompetencyAreaResponse,
)
from typing import List
from app.services.content_fetcher import fetch_url_content
from app.services.llm_service import llm_service

router = APIRouter()


# TODO: Replace with actual auth when implemented
# For now, use a test user ID
TEST_USER_ID = UUID("00000000-0000-0000-0000-000000000001")


def get_current_user_id() -> UUID:
    """Get current user ID. Placeholder until auth is implemented."""
    return TEST_USER_ID


@router.post("/", response_model=TargetContextResponse)
async def create_target(
    request: CreateTargetRequest,
    db: Client = Depends(get_db),
    user_id: UUID = Depends(get_current_user_id),
):
    """Create a new target context (URL, text, or document)."""
    # Validate input
    if not request.source_url and not request.source_text:
        raise HTTPException(
            status_code=400,
            detail="Either source_url or source_text must be provided"
        )
    
    # Fetch content if URL is provided
    raw_content = None
    if request.source_url:
        try:
            raw_content = await fetch_url_content(request.source_url)
        except ValueError as e:
            raise HTTPException(status_code=400, detail=str(e))
    
    # Use source_text as raw_content if no URL
    if not raw_content and request.source_text:
        raw_content = request.source_text
    
    # Create target context record
    target_id = uuid4()
    now = datetime.utcnow().isoformat()
    
    try:
        result = db.table("target_contexts").insert({
            "id": str(target_id),
            "user_id": str(user_id),
            "title": request.title,
            "source_url": request.source_url,
            "source_text": request.source_text,
            "context_type": request.context_type,
            "deadline": request.deadline.isoformat() if request.deadline else None,
            "raw_content": raw_content,
            "parsed_data": None,
            "created_at": now,
            "updated_at": now,
        }).execute()
        
        if not result.data:
            raise HTTPException(status_code=500, detail="Failed to create target context")
        
        target_data = result.data[0]
        
        # Parse deadline if present
        deadline = None
        if target_data.get("deadline"):
            if isinstance(target_data["deadline"], str):
                deadline = datetime.fromisoformat(target_data["deadline"].replace('Z', '+00:00')).date()
            else:
                deadline = target_data["deadline"]
        
        # Parse created_at
        created_at_str = target_data["created_at"]
        if isinstance(created_at_str, str):
            created_at = datetime.fromisoformat(created_at_str.replace('Z', '+00:00'))
        else:
            created_at = created_at_str
        
        # Convert to response model
        return TargetContextResponse(
            id=UUID(target_data["id"]),
            user_id=UUID(target_data["user_id"]),
            title=target_data["title"],
            source_url=target_data.get("source_url"),
            context_type=target_data["context_type"],
            deadline=deadline,
            parsed_data=target_data.get("parsed_data"),
            created_at=created_at,
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Database error: {str(e)}"
        )


@router.get("/", response_model=list[TargetContextResponse])
async def list_targets():
    """List all target contexts for the current user."""
    raise HTTPException(status_code=501, detail="Not yet implemented")


@router.get("/{target_id}", response_model=TargetContextResponse)
async def get_target(
    target_id: UUID,
    db: Client = Depends(get_db),
    user_id: UUID = Depends(get_current_user_id),
):
    """Get a target context with its parsed competencies."""
    try:
        result = db.table("target_contexts").select("*").eq("id", str(target_id)).eq("user_id", str(user_id)).execute()
        
        if not result.data or len(result.data) == 0:
            raise HTTPException(status_code=404, detail="Target context not found")
        
        target_data = result.data[0]
        
        # Parse deadline if present
        deadline = None
        if target_data.get("deadline"):
            if isinstance(target_data["deadline"], str):
                deadline = datetime.fromisoformat(target_data["deadline"].replace('Z', '+00:00')).date()
            else:
                deadline = target_data["deadline"]
        
        # Parse created_at
        created_at_str = target_data["created_at"]
        if isinstance(created_at_str, str):
            created_at = datetime.fromisoformat(created_at_str.replace('Z', '+00:00'))
        else:
            created_at = created_at_str
        
        # Parse parsed_data if present
        parsed_data = None
        if target_data.get("parsed_data"):
            parsed_data = ParsedTargetData(**target_data["parsed_data"])
        
        return TargetContextResponse(
            id=UUID(target_data["id"]),
            user_id=UUID(target_data["user_id"]),
            title=target_data["title"],
            source_url=target_data.get("source_url"),
            context_type=target_data["context_type"],
            deadline=deadline,
            parsed_data=parsed_data,
            created_at=created_at,
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error fetching target: {str(e)}"
        )


@router.get("/{target_id}/competencies", response_model=List[CompetencyAreaResponse])
async def get_target_competencies(
    target_id: UUID,
    db: Client = Depends(get_db),
    user_id: UUID = Depends(get_current_user_id),
):
    """Get all competency areas for a target context."""
    try:
        # Verify target exists and belongs to user
        target_result = db.table("target_contexts").select("id").eq("id", str(target_id)).eq("user_id", str(user_id)).execute()
        
        if not target_result.data or len(target_result.data) == 0:
            raise HTTPException(status_code=404, detail="Target context not found")
        
        # Fetch competencies
        comp_result = db.table("competency_areas").select("*").eq("target_context_id", str(target_id)).order("sequence_order").execute()
        
        competencies = []
        for comp_data in comp_result.data or []:
            competencies.append(CompetencyAreaResponse(
                id=UUID(comp_data["id"]),
                target_context_id=UUID(comp_data["target_context_id"]),
                name=comp_data["name"],
                description=comp_data["description"],
                weight=comp_data["weight"],
                prerequisites=comp_data.get("prerequisites", []),
                evidence_signals=comp_data.get("evidence_signals", []),
            ))
        
        return competencies
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error fetching competencies: {str(e)}"
        )


@router.post("/{target_id}/parse")
async def parse_target(
    target_id: UUID,
    db: Client = Depends(get_db),
    user_id: UUID = Depends(get_current_user_id),
):
    """Trigger LLM parsing of target context into competency areas."""
    try:
        # 1. Fetch target from DB
        result = db.table("target_contexts").select("*").eq("id", str(target_id)).eq("user_id", str(user_id)).execute()
        
        if not result.data or len(result.data) == 0:
            raise HTTPException(status_code=404, detail="Target context not found")
        
        target_data = result.data[0]
        
        # Check if already parsed
        if target_data.get("parsed_data"):
            raise HTTPException(
                status_code=400,
                detail="Target context has already been parsed. Use GET endpoint to retrieve parsed data."
            )
        
        # Get raw content
        raw_content = target_data.get("raw_content")
        if not raw_content:
            raise HTTPException(
                status_code=400,
                detail="No raw content available for parsing. Please ensure target was created with URL or text."
            )
        
        # 2. Call LLM service to parse
        context_type = target_data.get("context_type", "custom")
        parsed_data: ParsedTargetData = await llm_service.parse_target(raw_content, context_type)
        
        # 3. Save parsed_data to target_contexts
        now = datetime.utcnow().isoformat()
        update_result = db.table("target_contexts").update({
            "parsed_data": parsed_data.model_dump(),
            "updated_at": now,
        }).eq("id", str(target_id)).execute()
        
        if not update_result.data:
            raise HTTPException(status_code=500, detail="Failed to update target context")
        
        # 4. Create CompetencyArea records
        competency_responses = []
        for idx, comp in enumerate(parsed_data.competency_areas):
            comp_id = uuid4()
            comp_result = db.table("competency_areas").insert({
                "id": str(comp_id),
                "target_context_id": str(target_id),
                "name": comp.name,
                "description": comp.description,
                "weight": comp.weight,
                "prerequisites": comp.prerequisites,
                "evidence_signals": comp.evidence_signals,
                "sequence_order": idx,
                "created_at": now,
                "updated_at": now,
            }).execute()
            
            if comp_result.data:
                comp_data = comp_result.data[0]
                competency_responses.append(CompetencyAreaResponse(
                    id=UUID(comp_data["id"]),
                    target_context_id=UUID(comp_data["target_context_id"]),
                    name=comp_data["name"],
                    description=comp_data["description"],
                    weight=comp_data["weight"],
                    prerequisites=comp_data.get("prerequisites", []),
                    evidence_signals=comp_data.get("evidence_signals", []),
                ))
        
        # 5. Return parsed result
        return {
            "target_id": str(target_id),
            "parsed_data": parsed_data.model_dump(),
            "competencies": [
                {
                    "id": str(comp.id),
                    "target_context_id": str(comp.target_context_id),
                    "name": comp.name,
                    "description": comp.description,
                    "weight": comp.weight,
                    "prerequisites": comp.prerequisites,
                    "evidence_signals": comp.evidence_signals,
                }
                for comp in competency_responses
            ],
            "summary": parsed_data.summary,
            "total_competencies": len(competency_responses),
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error parsing target: {str(e)}"
        )
