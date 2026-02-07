# DIFF — Implementation Roadmap
# Task-by-task guide for building with Cursor AI

**Based on:** [PRD v1.0](./PRD.md) — February 7, 2025

## HOW TO USE THIS FILE

Open this in Cursor and use it as your guide. Each task is designed to be
a single prompt to Cursor. Copy the task description, paste it into Cursor's
chat, and let it implement. Check off tasks as you complete them.

## Development Milestones (PRD Section 7.2)

- **M0 (Week 1):** Interactive demo (React artifact) showing gap map + build plan for SFI use case
- **M1 (Weeks 2–3):** Working target ingestion + gap analysis backend with Claude API integration
- **M2 (Weeks 4–5):** Full pipeline: ingest → assess → diff → build path → tracking
- **M3 (Weeks 6–8):** Portfolio page, readiness scoring, progress tracking dashboard

---

## MILESTONE 0: Interactive Demo (Week 1)
> Goal: A working React artifact that demonstrates the concept  
> **Success Metric:** Partner can interact with and understand the concept

- [ ] **M0.1** Create a landing page at `apps/web/src/app/page.tsx` with:
  - Hero section: "DIFF" branding, tagline, CTA button
  - Problem/Solution section
  - How it works: 5-stage pipeline visual
  - Use the design system colors from tailwind.config.ts

- [ ] **M0.2** Build the GapMap component at `apps/web/src/components/gap-map/GapMap.tsx`:
  - Takes an array of GapScore objects
  - Renders a grid of cards, each color-coded (green/yellow/red)
  - Each card shows: competency name, score bar, status badge, brief reasoning
  - Animated score bars that fill on mount
  - Use hardcoded SFI data for demo

- [ ] **M0.3** Build the BuildTimeline component at `apps/web/src/components/build-path/BuildTimeline.tsx`:
  - Takes an array of BuildProject objects
  - Renders a vertical timeline grouped by week
  - Each project shows: title, artifact type icon, estimated hours, target gaps
  - Status indicators (planned/in-progress/completed)
  - Use hardcoded 12-week SFI build plan

- [ ] **M0.4** Create a demo page at `apps/web/src/app/demo/page.tsx`:
  - Combines GapMap + BuildTimeline + ProgressRing
  - Shows the full SFI CSSS gap analysis with real data
  - Interactive: click gaps to see details, click projects to expand
  - This IS the demo you share with your partner

---

## MILESTONE 1: Target Ingestion + Gap Analysis Backend (Weeks 2-3)
> Goal: Working API that can process any URL and produce a gap analysis  
> **Success Metric:** Can process any URL and produce a gap analysis

- [ ] **M1.1** Set up Supabase database:
  - Run `supabase start`
  - Apply migration: `supabase db push`
  - Verify tables exist in Supabase Studio (localhost:54323)

- [ ] **M1.2** Implement Supabase client in API:
  - Create `apps/api/app/db/client.py` with async Supabase client
  - Create dependency injection function for routes
  - Test connection with health check endpoint

- [ ] **M1.3** Implement target creation route (`POST /api/v1/targets`):
  - Accept title, source_url, source_text, context_type, deadline
  - If source_url provided, fetch content using httpx + BeautifulSoup
  - Save to target_contexts table
  - Return created target

- [ ] **M1.4** Implement target parsing route (`POST /api/v1/targets/{id}/parse`):
  - Fetch target's raw content
  - Call llm_service.parse_target()
  - Save parsed_data to target_contexts
  - Create CompetencyArea records from parsed competencies
  - Return parsed result with competency IDs

- [ ] **M1.5** Implement diff session creation (`POST /api/v1/diffs`):
  - Accept target_context_id, prep dates, self-assessment data
  - Create diff_sessions record
  - Return session

- [ ] **M1.6** Implement gap analysis (`POST /api/v1/diffs/{id}/analyze`):
  - Fetch target competencies
  - Build user profile from self_assessment + any connected data
  - Call llm_service.analyze_gaps()
  - Create GapScore records
  - Update session status to 'active'
  - Return gap scores

- [ ] **M1.7** Test end-to-end flow manually:
  - Create target with SFI CSSS URL
  - Parse target
  - Create diff session
  - Run gap analysis
  - Verify gap scores in database

---

## MILESTONE 2: Full Pipeline (Weeks 4-5)
> Goal: End-to-end flow from URL input to build path generation

- [ ] **M2.1** Implement build path generation (`POST /api/v1/diffs/{id}/generate-path`):
  - Fetch gap scores for session
  - Accept constraints (hours/week, budget, commitments)
  - Call llm_service.generate_build_path()
  - Save BuildProject records with sequence ordering
  - Return generated projects

- [ ] **M2.2** Implement project tracking routes:
  - `PATCH /api/v1/projects/{id}` — update status
  - `POST /api/v1/projects/{id}/complete` — mark complete + link artifact

- [ ] **M2.3** Implement artifact routes:
  - `POST /api/v1/artifacts` — create artifact
  - `GET /api/v1/artifacts` — list user's artifacts

- [ ] **M2.4** Build the New Diff wizard UI (`apps/web/src/app/(dashboard)/new/page.tsx`):
  - Step 1: Enter target (URL or paste text)
  - Step 2: Review parsed competencies (allow editing)
  - Step 3: Self-assessment questionnaire
  - Step 4: Set prep dates and constraints
  - Step 5: Review and launch analysis
  - Use React Query for API calls

- [ ] **M2.5** Build the Diff detail page (`apps/web/src/app/(dashboard)/diff/[id]/page.tsx`):
  - GapMap component connected to real API data
  - Loading states during analysis
  - Error handling

- [ ] **M2.6** Build the Build Path page (`apps/web/src/app/(dashboard)/diff/[id]/build-path/page.tsx`):
  - BuildTimeline connected to real data
  - Project cards with status updates
  - Artifact submission form

---

## MILESTONE 3: Portfolio + Polish (Weeks 6-8)
> Goal: Peipei actively using DIFF for SFI prep  
> **Success Metric:** Peipei actively using DIFF for SFI prep

- [ ] **M3.1** Add Supabase Auth:
  - Magic link + GitHub OAuth login
  - Protected routes in Next.js middleware
  - User profile creation on signup

- [ ] **M3.2** Build the dashboard home (`apps/web/src/app/(dashboard)/page.tsx`):
  - List of diff sessions with summary cards
  - Overall readiness score
  - Recent activity feed
  - Quick-action buttons

- [ ] **M3.3** Build the portfolio page (`apps/web/src/app/portfolio/[userId]/page.tsx`):
  - Public page (no auth required)
  - Grid of published artifacts
  - Readiness score visualization
  - Gap progression chart over time
  - Shareable URL

- [ ] **M3.4** Add gap score history tracking:
  - Record score changes over time (trigger already in migration)
  - Build progression chart component using Recharts
  - Show "gap closure velocity" metric

- [ ] **M3.5** Deploy:
  - Frontend to Vercel
  - Backend to Railway
  - Supabase cloud project
  - Custom domain

---

## NOTES FOR CURSOR

When implementing any task:
1. Read .cursorrules first for context
2. Use the types from packages/shared/src/types.ts
3. Follow the coding standards (TypeScript strict, Pydantic v2, etc.)
4. Handle loading and error states in all UI components
5. Keep the gap map visualization as the hero — invest extra care there
6. Test each endpoint manually before moving to the next task
