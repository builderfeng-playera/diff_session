# DIFF

> Close the gap between where you are and where you need to perform.

**DIFF** is an AI-powered system that detects the gap between your current capabilities and a target performance context, then generates a build-focused action plan to close it through real projects, real publishing, and real portfolio output.

**Version:** 1.0 — MVP  
**Founding Use Case:** Preparing for the Santa Fe Institute Complex Systems Summer School (CSSS), June 8 – July 4, 2025

## Product Vision

DIFF is the infrastructure for systematic capability gap-closing in the age of AI. It transforms the anxiety of "I'm not ready" into a clear, executable build plan with tangible outputs.

**Core Thesis:** Difference as a Product — The delta between where you are and where you need to perform is not a void to be afraid of — it's a structured space that can be mapped, decomposed into build projects, and converted into portfolio artifacts.

## Target Users

- **The Transitioning Researcher:** Graduate students entering unfamiliar domains for collaborations, summer schools, or cross-disciplinary projects
- **The Career Transitioner:** Professionals moving between industries who need to demonstrate competence quickly
- **The Ambitious Builder:** Founders entering adjacent verticals who need domain fluency while shipping products

## Quick Start

### Prerequisites

- Node.js 20+
- Python 3.11+
- pnpm (`npm install -g pnpm`)
- uv (`pip install uv`)
- Supabase CLI (`brew install supabase/tap/supabase`)
- Docker (for local Supabase)

### Setup

```bash
# Clone and install
git clone <repo-url> diff
cd diff

# Frontend
cd apps/web
pnpm install
cp .env.example .env.local
# Fill in Supabase + API keys

# Backend
cd ../api
uv sync
cp .env.example .env
# Fill in Supabase + Anthropic keys
# Example Anthropic API key: sk_e5ec71d9_a491add896e4e94da35be769927505a579f8

# Database
cd ../..
supabase start
supabase db push

# Run
# Terminal 1: Backend
cd apps/api && uvicorn main:app --reload --port 8000

# Terminal 2: Frontend
cd apps/web && pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## Architecture

```
DEFINE TARGET → ASSESS STATE → COMPUTE DIFF → BUILD PATH → TRACK & SHIP
     │              │              │              │              │
  URL/text      GitHub/CV     Gap Map 🟢🟡🔴   Projects     Portfolio
  parsing       evidence      visualization   generation    tracking
```

### Core Features (MVP)

- **F1: Target Context Ingestion** — Parse URLs, documents, or text to extract competencies
- **F2: Current State Assessment** — Map user evidence (GitHub, resume, publications) to target competencies
- **F3: Gap Visualization** — Color-coded gap map (green/yellow/red) showing readiness status
- **F4: Build Path Generator** — AI-generated time-bound project sequence with publishable artifacts
- **F5: Portfolio Tracker** — Track progress, update gap map, generate shareable portfolio page

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, React 18, TypeScript, Tailwind, shadcn/ui |
| Backend | Python, FastAPI, Pydantic v2 |
| Database | PostgreSQL, Supabase, pgvector |
| LLM | Anthropic Claude API |
| Auth | Supabase Auth |
| Deploy | Vercel + Railway |

## Project Structure

```
diff/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # FastAPI backend
├── packages/
│   ├── shared/       # Shared TypeScript types
│   └── db/           # Database schemas + migrations
├── docs/             # PRD, architecture docs
├── scripts/          # Dev tooling
└── supabase/         # Supabase config + migrations
```

## Development Milestones

- **M0 (Week 1):** Interactive demo showing gap map + build plan for SFI use case
- **M1 (Weeks 2–3):** Working target ingestion + gap analysis backend with Claude API
- **M2 (Weeks 4–5):** Full pipeline: ingest → assess → diff → build path → tracking
- **M3 (Weeks 6–8):** Portfolio page, readiness scoring, progress tracking dashboard

## Documentation

- [Product Requirements Document (PRD)](./docs/PRD.md) — Full product specification
- [Implementation Roadmap](./docs/IMPLEMENTATION_ROADMAP.md) — Task-by-task development guide

## License

Proprietary — Alive Agent Lab
