# ============================================================
# DIFF API — Configuration
# ============================================================

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # Database
    database_url: str = "postgresql://postgres:postgres@localhost:54322/postgres"
    
    # Supabase
    supabase_url: str = ""
    supabase_service_role_key: str = ""
    
    # Anthropic
    anthropic_api_key: str = ""
    default_model: str = "claude-sonnet-4-20250514"
    analysis_model: str = "claude-opus-4-20250514"
    
    # CORS
    cors_origins: list[str] = ["http://localhost:3000"]
    
    # App
    debug: bool = True
    
    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()
