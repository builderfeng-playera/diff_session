// ============================================================
// DIFF — Shared Types
// Core domain types used by both frontend and backend
// ============================================================

// === Enums ===

export type ContextType = 'summer_school' | 'job' | 'collaboration' | 'conference' | 'custom';

export type GapStatus = 'red' | 'yellow' | 'green';

export type ArtifactType =
  | 'blog_post'
  | 'code_repo'
  | 'notebook'
  | 'paper_draft'
  | 'visualization'
  | 'web_app'
  | 'research_proposal'
  | 'literature_review';

export type ProjectStatus = 'planned' | 'in_progress' | 'completed' | 'skipped';

export type DiffSessionStatus = 'draft' | 'analyzing' | 'active' | 'completed';

// === Core Entities ===

export interface User {
  id: string;
  email: string;
  name: string;
  githubUrl?: string;
  portfolioUrl?: string;
  createdAt: string;
}

export interface TargetContext {
  id: string;
  userId: string;
  title: string;
  sourceUrl?: string;
  sourceText?: string;
  contextType: ContextType;
  deadline?: string;
  parsedData?: ParsedTargetData;
  createdAt: string;
}

export interface ParsedTargetData {
  summary: string;
  competencyAreas: CompetencyArea[];
  collaborationExpectations: string;
  evaluationCriteria: string[];
  programDetails: {
    duration: string;
    format: string;
    participantProfile: string;
  };
}

export interface CompetencyArea {
  id: string;
  targetContextId: string;
  name: string;
  description: string;
  weight: number;
  prerequisites: string[];
  evidenceSignals: string[];
  createdAt: string;
}

export interface DiffSession {
  id: string;
  userId: string;
  targetContextId: string;
  status: DiffSessionStatus;
  prepStartDate: string;
  prepEndDate: string;
  createdAt: string;
  updatedAt: string;
  // Populated relations
  targetContext?: TargetContext;
  gaps?: GapScore[];
  projects?: BuildProject[];
}

export interface Evidence {
  source: string;       // e.g., "GitHub", "Resume", "Self-assessment"
  description: string;  // What was found
  url?: string;         // Link to evidence
  strength: number;     // 0-1 how strong this evidence is
}

export interface GapScore {
  id: string;
  diffSessionId: string;
  competencyAreaId: string;
  competencyName: string;
  competencyDescription: string;
  score: number;
  status: GapStatus;
  evidence: Evidence[];
  aiReasoning: string;
  bridgeStrategy: string;
  updatedAt: string;
}

export interface BuildProject {
  id: string;
  diffSessionId: string;
  title: string;
  description: string;
  weekNumber: number;
  estimatedHours: number;
  artifactType: ArtifactType;
  targetGaps: string[];
  keyActivities: string[];
  resources: string[];
  publishChannel: string;
  status: ProjectStatus;
  sequenceOrder: number;
  createdAt: string;
  completedAt?: string;
  // Populated
  artifact?: Artifact;
}

export interface Artifact {
  id: string;
  buildProjectId: string;
  userId: string;
  title: string;
  type: ArtifactType;
  url: string;
  description: string;
  publishedAt?: string;
  status: 'draft' | 'published';
}

// === API Request/Response Types ===

export interface CreateTargetRequest {
  title: string;
  sourceUrl?: string;
  sourceText?: string;
  contextType: ContextType;
  deadline?: string;
}

export interface CreateDiffRequest {
  targetContextId: string;
  prepStartDate: string;
  prepEndDate: string;
  selfAssessment?: Record<string, string>;
  githubUrl?: string;
  resumeText?: string;
}

export interface GenerateBuildPathRequest {
  diffSessionId: string;
  hoursPerWeek: number;
  budgetDescription: string;
  existingCommitments: string;
  preferredArtifactTypes: ArtifactType[];
}

export interface UpdateProjectRequest {
  status?: ProjectStatus;
  completedAt?: string;
}

export interface CreateArtifactRequest {
  buildProjectId: string;
  title: string;
  type: ArtifactType;
  url: string;
  description: string;
}

// === Dashboard / Aggregation Types ===

export interface DiffSummary {
  session: DiffSession;
  targetTitle: string;
  totalGaps: number;
  greenCount: number;
  yellowCount: number;
  redCount: number;
  completedProjects: number;
  totalProjects: number;
  overallReadiness: number;   // 0-1 weighted average
  daysRemaining: number;
}

export interface PortfolioView {
  user: User;
  artifacts: Artifact[];
  readinessScore: number;
  gapProgression: GapProgressionEntry[];
  targetContext: TargetContext;
}

export interface GapProgressionEntry {
  date: string;
  competencyName: string;
  score: number;
  status: GapStatus;
}

// === Utility Types ===

export function getGapStatus(score: number): GapStatus {
  if (score >= 0.7) return 'green';
  if (score >= 0.4) return 'yellow';
  return 'red';
}

export function getGapLabel(status: GapStatus): string {
  switch (status) {
    case 'green': return 'Strong Overlap';
    case 'yellow': return 'Adjacent Possible';
    case 'red': return 'Significant Gap';
  }
}

export function getArtifactTypeLabel(type: ArtifactType): string {
  const labels: Record<ArtifactType, string> = {
    blog_post: 'Blog Post',
    code_repo: 'Code Repository',
    notebook: 'Jupyter Notebook',
    paper_draft: 'Paper Draft',
    visualization: 'Visualization',
    web_app: 'Web App',
    research_proposal: 'Research Proposal',
    literature_review: 'Literature Review',
  };
  return labels[type];
}
