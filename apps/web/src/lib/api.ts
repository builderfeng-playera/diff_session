// ============================================================
// DIFF Web — API Client
// ============================================================

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface CreateTargetRequest {
  title: string;
  source_url?: string;
  source_text?: string;
  context_type?: 'summer_school' | 'job' | 'collaboration' | 'conference' | 'custom';
  deadline?: string;
}

export interface TargetContextResponse {
  id: string;
  user_id: string;
  title: string;
  source_url?: string;
  context_type: string;
  deadline?: string;
  parsed_data?: any;
  created_at: string;
}

export async function createTarget(request: CreateTargetRequest): Promise<TargetContextResponse> {
  let response: Response;
  
  try {
    response = await fetch(`${API_BASE_URL}/api/v1/targets/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });
  } catch (error) {
    // Handle network errors (connection refused, DNS failure, etc.)
    if (error instanceof TypeError && (error.message.includes('fetch') || error.message.includes('Failed to fetch'))) {
      throw new Error('Cannot connect to API server. Make sure the backend is running on port 8000.');
    }
    throw error;
  }

  // Handle HTTP errors
  if (!response.ok) {
    let errorMessage = 'Failed to create target';
    
    try {
      const error = await response.json();
      errorMessage = error.detail || error.message || errorMessage;
    } catch {
      // If response isn't JSON, provide helpful message based on status
      if (response.status === 500) {
        errorMessage = 'Server error: The API server is running but encountered an error. This usually means Supabase is not configured. See SETUP_SUPABASE.md for setup instructions.';
      } else if (response.status === 404) {
        errorMessage = 'API endpoint not found. Check that the API server is running the latest version.';
      } else {
        errorMessage = response.statusText || `HTTP ${response.status} error`;
      }
    }
    
    throw new Error(errorMessage);
  }

  return response.json();
}

export interface CompetencyArea {
  id: string;
  target_context_id: string;
  name: string;
  description: string;
  weight: number;
  prerequisites: string[];
  evidence_signals: string[];
}

export interface ParseTargetResponse {
  target_id: string;
  parsed_data: {
    summary: string;
    competency_areas: Array<{
      name: string;
      description: string;
      weight: number;
      prerequisites: string[];
      evidence_signals: string[];
    }>;
    collaboration_expectations?: string;
    evaluation_criteria?: string[];
    program_details?: {
      duration?: string;
      format?: string;
      participant_profile?: string;
    };
  };
  competencies: CompetencyArea[];
  summary: string;
  total_competencies: number;
}

export async function getTarget(targetId: string): Promise<TargetContextResponse> {
  const response = await fetch(`${API_BASE_URL}/api/v1/targets/${targetId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Failed to get target' }));
    throw new Error(error.detail || 'Failed to get target');
  }

  return response.json();
}

export async function getTargetCompetencies(targetId: string): Promise<CompetencyArea[]> {
  const response = await fetch(`${API_BASE_URL}/api/v1/targets/${targetId}/competencies`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Failed to get competencies' }));
    throw new Error(error.detail || 'Failed to get competencies');
  }

  return response.json();
}

export async function parseTarget(targetId: string): Promise<ParseTargetResponse> {
  const response = await fetch(`${API_BASE_URL}/api/v1/targets/${targetId}/parse`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Failed to parse target' }));
    throw new Error(error.detail || 'Failed to parse target');
  }

  return response.json();
}
