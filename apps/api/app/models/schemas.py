# ============================================================
# DIFF API — Pydantic Schemas
# Request/Response models for all API endpoints
# ============================================================

from datetime import date, datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, Field


# === Enums as Literals ===

from typing import Literal

ContextType = Literal['summer_school', 'job', 'collaboration', 'conference', 'custom']
GapStatus = Literal['red', 'yellow', 'green']
ArtifactType = Literal[
    'blog_post', 'code_repo', 'notebook', 'paper_draft',
    'visualization', 'web_app', 'research_proposal', 'literature_review'
]
ProjectStatus = Literal['planned', 'in_progress', 'completed', 'skipped']
DiffSessionStatus = Literal['draft', 'analyzing', 'active', 'completed']


# === Target Context ===

class ProgramDetails(BaseModel):
    duration: str
    format: str
    participant_profile: str


class CompetencyAreaParsed(BaseModel):
    name: str
    description: str
    weight: float = Field(ge=0, le=1)
    prerequisites: list[str] = []
    evidence_signals: list[str] = []


class ParsedTargetData(BaseModel):
    summary: str
    competency_areas: list[CompetencyAreaParsed]
    collaboration_expectations: str = ""
    evaluation_criteria: list[str] = []
    program_details: Optional[ProgramDetails] = None


class CreateTargetRequest(BaseModel):
    title: str
    source_url: Optional[str] = None
    source_text: Optional[str] = None
    context_type: ContextType = 'custom'
    deadline: Optional[date] = None


class TargetContextResponse(BaseModel):
    id: UUID
    user_id: UUID
    title: str
    source_url: Optional[str]
    context_type: ContextType
    deadline: Optional[date]
    parsed_data: Optional[ParsedTargetData]
    created_at: datetime

    model_config = {"from_attributes": True}


# === Competency Areas ===

class CompetencyAreaCreate(BaseModel):
    name: str
    description: str
    weight: float = Field(ge=0, le=1, default=0.5)
    prerequisites: list[str] = []
    evidence_signals: list[str] = []


class CompetencyAreaResponse(BaseModel):
    id: UUID
    target_context_id: UUID
    name: str
    description: str
    weight: float
    prerequisites: list[str]
    evidence_signals: list[str]

    model_config = {"from_attributes": True}


# === Diff Sessions ===

class CreateDiffRequest(BaseModel):
    target_context_id: UUID
    prep_start_date: date
    prep_end_date: date
    self_assessment: Optional[dict] = None
    github_url: Optional[str] = None
    resume_text: Optional[str] = None


class DiffSessionResponse(BaseModel):
    id: UUID
    user_id: UUID
    target_context_id: UUID
    status: DiffSessionStatus
    prep_start_date: Optional[date]
    prep_end_date: Optional[date]
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


# === Gap Scores ===

class Evidence(BaseModel):
    source: str
    description: str
    url: Optional[str] = None
    strength: float = Field(ge=0, le=1, default=0.5)


class GapScoreResult(BaseModel):
    """LLM output format for gap analysis."""
    competency_id: Optional[str] = None
    competency_name: str
    score: float = Field(ge=0, le=1)
    status: GapStatus
    evidence: list[Evidence] = []
    ai_reasoning: str = ""
    bridge_strategy: str = ""


class GapScoreResponse(BaseModel):
    id: UUID
    diff_session_id: UUID
    competency_area_id: UUID
    competency_name: str
    competency_description: str
    score: float
    status: GapStatus
    evidence: list[Evidence]
    ai_reasoning: Optional[str]
    bridge_strategy: Optional[str]
    updated_at: datetime

    model_config = {"from_attributes": True}


# === Build Projects ===

class BuildProjectCreate(BaseModel):
    """LLM output format for build path generation."""
    title: str
    description: str
    week_number: int
    estimated_hours: float = 4.0
    artifact_type: ArtifactType
    target_gaps: list[str] = []         # Competency names
    key_activities: list[str] = []
    resources: list[str] = []
    publish_channel: str = ""


class BuildProjectResponse(BaseModel):
    id: UUID
    diff_session_id: UUID
    title: str
    description: str
    week_number: int
    estimated_hours: float
    artifact_type: ArtifactType
    target_gaps: list[str]
    key_activities: list[str]
    resources: list[str]
    publish_channel: Optional[str]
    status: ProjectStatus
    sequence_order: int
    created_at: datetime
    completed_at: Optional[datetime]

    model_config = {"from_attributes": True}


class UpdateProjectRequest(BaseModel):
    status: Optional[ProjectStatus] = None


# === Artifacts ===

class CreateArtifactRequest(BaseModel):
    build_project_id: Optional[UUID] = None
    title: str
    type: ArtifactType
    url: str
    description: str = ""


class ArtifactResponse(BaseModel):
    id: UUID
    build_project_id: Optional[UUID]
    user_id: UUID
    title: str
    type: ArtifactType
    url: str
    description: str
    published_at: Optional[datetime]
    status: str

    model_config = {"from_attributes": True}


# === Aggregations ===

class DiffSummaryResponse(BaseModel):
    session: DiffSessionResponse
    target_title: str
    total_gaps: int
    green_count: int
    yellow_count: int
    red_count: int
    completed_projects: int
    total_projects: int
    overall_readiness: float
    days_remaining: int


class GenerateBuildPathRequest(BaseModel):
    hours_per_week: float = 10.0
    budget_description: str = "Minimal — student/founder mode"
    existing_commitments: str = ""
    preferred_artifact_types: list[ArtifactType] = [
        "blog_post", "code_repo", "notebook"
    ]
