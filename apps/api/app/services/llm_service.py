# ============================================================
# DIFF API — LLM Service
# Core AI engine for target parsing, gap analysis, and
# build path generation.
# ============================================================

import json
from uuid import uuid4

import anthropic

from app.config import settings
from app.models.schemas import (
    ParsedTargetData,
    CompetencyAreaCreate,
    GapScoreResult,
    BuildProjectCreate,
)


class LLMService:
    """Service layer for all Claude API interactions."""

    def __init__(self):
        self.client = anthropic.AsyncAnthropic(api_key=settings.anthropic_api_key)

    # --------------------------------------------------------
    # STAGE 1: DEFINE TARGET — Parse a target context
    # --------------------------------------------------------
    async def parse_target(self, content: str, context_type: str) -> ParsedTargetData:
        """Parse raw target content into structured competency areas."""
        
        prompt = f"""You are analyzing a target context to extract the competency areas a participant would need.

<target_context>
{content}
</target_context>

<context_type>{context_type}</context_type>

Analyze this target context and extract:

1. A brief summary of what this target context expects from participants
2. A comprehensive list of competency areas (typically 6-12). For each:
   - name: Short label (e.g., "Nonlinear Dynamics")
   - description: What competence in this area looks like (2-3 sentences)
   - weight: Importance 0-1 based on how central it is to the program/role
   - prerequisites: What foundational knowledge is assumed (list of strings)
   - evidence_signals: What would demonstrate readiness — publications, projects, coursework (list of strings)
3. Collaboration expectations: What kind of teamwork is expected
4. Evaluation criteria: How participants are assessed (list of strings)
5. Program details: duration, format, participant profile

Return ONLY valid JSON with this exact structure:
{{
  "summary": "...",
  "competency_areas": [
    {{
      "name": "...",
      "description": "...",
      "weight": 0.8,
      "prerequisites": ["...", "..."],
      "evidence_signals": ["...", "..."]
    }}
  ],
  "collaboration_expectations": "...",
  "evaluation_criteria": ["...", "..."],
  "program_details": {{
    "duration": "...",
    "format": "...",
    "participant_profile": "..."
  }}
}}"""

        response = await self.client.messages.create(
            model=settings.default_model,
            max_tokens=4096,
            messages=[{"role": "user", "content": prompt}],
        )
        
        text = response.content[0].text
        # Strip markdown code fences if present
        text = text.strip()
        if text.startswith("```"):
            text = text.split("\n", 1)[1]
        if text.endswith("```"):
            text = text.rsplit("```", 1)[0]
        text = text.strip()
        
        data = json.loads(text)
        return ParsedTargetData(**data)

    # --------------------------------------------------------
    # STAGE 3: COMPUTE DIFF — Analyze gaps
    # --------------------------------------------------------
    async def analyze_gaps(
        self,
        competencies: list[dict],
        user_profile: dict,
    ) -> list[GapScoreResult]:
        """Compute gap scores between user profile and target competencies."""
        
        prompt = f"""You are assessing the gap between a person's current capabilities and a target context.

<target_competencies>
{json.dumps(competencies, indent=2)}
</target_competencies>

<user_profile>
{json.dumps(user_profile, indent=2)}
</user_profile>

For each competency area, assess:
- score (0-1): How ready is this person?
  - 0.0-0.3: Little to no evidence of capability ("red" gap)
  - 0.4-0.6: Related experience but not direct; adjacent skills exist ("yellow" gap)
  - 0.7-1.0: Strong evidence of capability; ready to contribute ("green" gap)
- status: "red", "yellow", or "green" matching the score ranges above
- evidence: Array of objects with {{source, description, url (optional), strength (0-1)}}
- ai_reasoning: 2-3 sentence explanation of the assessment
- bridge_strategy: How their existing skills could connect to this area (2-3 sentences)

Be honest but constructive. Identify bridges from existing strengths to target areas.

Return ONLY valid JSON array:
[
  {{
    "competency_id": "...",
    "competency_name": "...",
    "score": 0.5,
    "status": "yellow",
    "evidence": [{{
      "source": "GitHub",
      "description": "...",
      "url": "...",
      "strength": 0.6
    }}],
    "ai_reasoning": "...",
    "bridge_strategy": "..."
  }}
]"""

        response = await self.client.messages.create(
            model=settings.analysis_model,  # Use Opus for deep analysis
            max_tokens=8192,
            messages=[{"role": "user", "content": prompt}],
        )
        
        text = response.content[0].text.strip()
        if text.startswith("```"):
            text = text.split("\n", 1)[1]
        if text.endswith("```"):
            text = text.rsplit("```", 1)[0]
        
        data = json.loads(text.strip())
        return [GapScoreResult(**item) for item in data]

    # --------------------------------------------------------
    # STAGE 4: BUILD PATH — Generate build projects
    # --------------------------------------------------------
    async def generate_build_path(
        self,
        gaps: list[dict],
        constraints: dict,
    ) -> list[BuildProjectCreate]:
        """Generate a sequence of build projects to close gaps."""
        
        prompt = f"""You are generating a build path — a sequence of concrete projects that close capability gaps through BUILDING, not passive learning.

<gap_analysis>
{json.dumps(gaps, indent=2)}
</gap_analysis>

<constraints>
- Available time: {constraints.get('weeks', 12)} weeks, {constraints.get('hours_per_week', 10)} hours/week
- Budget: {constraints.get('budget', 'Minimal — student/founder mode')}
- Existing commitments: {constraints.get('commitments', 'Research work, startup activities')}
- Preferred artifact types: {json.dumps(constraints.get('preferred_types', ['blog_post', 'code_repo', 'notebook']))}
</constraints>

Generate a week-by-week build plan. Each project MUST:
1. Map to one or more specific gaps (use competency_name as reference)
2. Produce a concrete, publishable artifact
3. Build on previous weeks (scaffolded progression)
4. Be completable in the estimated time
5. Bridge FROM the user's existing strengths TOWARD the target competency

For each project:
- title: Clear, specific project name
- description: 2-3 sentence description of what to build
- week_number: Which week (1-indexed)
- estimated_hours: Realistic hours to complete
- artifact_type: One of blog_post, code_repo, notebook, paper_draft, visualization, web_app, research_proposal, literature_review
- target_gaps: Array of competency names this project addresses
- key_activities: 3-5 concrete steps
- resources: Specific books, papers, tools, datasets
- publish_channel: Where to share (Substack, GitHub, etc.)

Prioritize: red gaps > yellow gaps > green gaps.
Front-load foundational bridges. End with integration/synthesis projects.

Return ONLY valid JSON array:
[
  {{
    "title": "...",
    "description": "...",
    "week_number": 1,
    "estimated_hours": 8,
    "artifact_type": "code_repo",
    "target_gaps": ["Nonlinear Dynamics", "Networks"],
    "key_activities": ["...", "...", "..."],
    "resources": ["...", "..."],
    "publish_channel": "GitHub + Substack"
  }}
]"""

        response = await self.client.messages.create(
            model=settings.default_model,
            max_tokens=8192,
            messages=[{"role": "user", "content": prompt}],
        )
        
        text = response.content[0].text.strip()
        if text.startswith("```"):
            text = text.split("\n", 1)[1]
        if text.endswith("```"):
            text = text.rsplit("```", 1)[0]
        
        data = json.loads(text.strip())
        return [BuildProjectCreate(**item) for item in data]


# Singleton
llm_service = LLMService()
