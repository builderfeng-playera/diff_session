# ============================================================
# DIFF API — Supabase Database Client
# ============================================================

from supabase import create_client, Client
from app.config import settings


def get_supabase_client() -> Client:
    """Get a Supabase client instance."""
    if not settings.supabase_url or not settings.supabase_service_role_key:
        raise ValueError(
            "SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in environment"
        )
    
    return create_client(
        settings.supabase_url,
        settings.supabase_service_role_key
    )


# Singleton instance
_supabase_client: Client | None = None


def get_db() -> Client:
    """Dependency injection function for FastAPI routes."""
    global _supabase_client
    if _supabase_client is None:
        _supabase_client = get_supabase_client()
    return _supabase_client
