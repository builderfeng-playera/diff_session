# PRODUCT REQUIREMENTS DOCUMENT
# DIFF
Close the gap between where you are and where you need to perform.

**Version:** 1.0 — MVP  
**Date:** February 7, 2025  
**Author:** Peipei Li — Alive Agent Lab  
**Status:** DRAFT — For Partner Review

---

## 1. Executive Summary

**Product Name:** DIFF  
**One-Liner:** An AI-powered system that detects the gap between your current capabilities and a target performance context, then generates a build-focused action plan to close it through real projects, real publishing, and real portfolio output.

### The Problem
Every ambitious professional faces moments where they must perform in unfamiliar territory on a deadline: a graduate student entering a new research collaboration, a career changer landing in a new domain, a founder pivoting into an adjacent market. Traditional learning solutions (courses, bootcamps, tutorials) optimize for coverage, not for closing a specific performance gap under real constraints. The result is wasted time, lingering anxiety, and a portfolio that doesn't demonstrate readiness.

### The Solution
DIFF treats the knowledge/skill gap itself as a structured, actionable product. It ingests a target context (e.g., a program syllabus, a job description, a collaboration brief), assesses the user's current state from their existing work, computes the delta, and generates a time-bound sequence of build projects that each produce a real, publishable artifact. The gap closes not through passive consumption but through deliberate creation.

### Founding Use Case
Peipei Li preparing for the Santa Fe Institute Complex Systems Summer School (CSSS), June 8 – July 4, 2025. A 4-week intensive residential program covering nonlinear dynamics, scaling theory, information theory, networks, agent-based models, and collaborative research projects with 50–60 participants from diverse disciplines.

---

## 2. Vision and Strategic Positioning

### 2.1 Product Vision
DIFF is the infrastructure for systematic capability gap-closing in the age of AI. It transforms the anxiety of "I'm not ready" into a clear, executable build plan with tangible outputs.

### 2.2 Core Thesis
**Difference as a Product:** The delta between where you are and where you need to perform is not a void to be afraid of — it's a structured space that can be mapped, decomposed into build projects, and converted into portfolio artifacts.

### 2.3 Theoretical Foundations

| Framework | Application in DIFF |
|-----------|-------------------|
| Zone of Proximal Development (Vygotsky) | DIFF identifies the zone just beyond current capability and provides AI scaffolding to make it actionable |
| Deliberate Practice (Ericsson) | Build projects target the edge of competence with rapid feedback loops, not generic exercises |
| Legitimate Peripheral Participation (Lave & Wenger) | Users participate in target communities through real artifacts before full membership |
| Adjacent Possible (Kauffman) | Maps the set of capabilities one build-project away from current state |
| Desirable Difficulties (Bjork) | Building real projects in unfamiliar domains is harder than coursework but produces superior long-term transfer |

### 2.4 Market Positioning
DIFF occupies a unique space between learning platforms and project management tools:

| Category | Examples | Optimizes For | DIFF Advantage |
|----------|----------|---------------|----------------|
| Online Courses | Coursera, edX | Knowledge coverage | Targeted gap, real output |
| Bootcamps | Buildspace, Replit | Project-based skill | Personalized to YOUR gap |
| AI Tutors | Khan Academy AI, Duolingo | Adaptive practice | Portfolio output, not exercises |
| PM / Goal Tools | Notion, Linear | Task management | AI-generated gap-aware plan |

---

## 3. Target Users and Use Cases

### 3.1 Primary Personas

**Persona 1: The Transitioning Researcher**
- Graduate students or early-career researchers entering unfamiliar domains for collaborations, summer schools, or cross-disciplinary projects
- Strong foundational skills but face domain-specific knowledge gaps with hard deadlines
- **Example:** CS student preparing for a complex systems program
- **Pain:** Anxiety about performing alongside domain experts
- **Need:** Concrete build plan that produces portfolio artifacts demonstrating readiness

**Persona 2: The Career Transitioner**
- Professionals moving between industries or roles who need to demonstrate competence in a new domain quickly
- Limited budget for formal education
- **Example:** Data scientist transitioning to AI engineering role
- **Pain:** Gap between resume and target job requirements
- **Need:** Targeted project portfolio that bridges the specific capability delta

**Persona 3: The Ambitious Builder**
- Founders and professionals entering adjacent verticals who need to rapidly develop domain fluency while shipping real products
- **Example:** Tech founder entering healthcare AI
- **Pain:** Moving fast without the domain depth for credibility
- **Need:** Structured gap-closing that doubles as market-facing output

### 3.2 Universal Constraint Pattern
All DIFF users share a common constraint structure:

| Constraint | Description | DIFF Response |
|------------|-------------|---------------|
| Limited Time | Days to months, not years | Time-aware prioritization of highest-impact gaps |
| Limited Budget | Cannot invest in multi-month programs | Free/low-cost build projects using open tools and data |
| Less Familiar Domain | Knowledge gap creates anxiety and imposter syndrome | Gap visualization reduces ambiguity; builds bridge from known to unknown |
| Real Deliverables | Must perform and collaborate, not just learn | Every action produces a publishable, shareable artifact |

---

## 4. Product Architecture

### 4.1 Core System Flow
DIFF operates as a five-stage pipeline, each producing tangible user-facing output:

| # | Stage | What Happens | User Output |
|---|-------|--------------|-------------|
| 1 | **DEFINE TARGET** | User inputs a target context (URL, document, or description). System ingests and parses syllabus, job description, or collaboration brief. | Structured target profile with key competency areas identified |
| 2 | **ASSESS STATE** | User connects existing work: GitHub repos, publications, blog posts, resume. System builds a competence profile across target dimensions. | Personal competence map with evidence links |
| 3 | **COMPUTE DIFF** | System calculates the delta between target profile and current state. Each gap area is classified by size and priority. | Visual gap map (green/yellow/red) with confidence scores |
| 4 | **BUILD PATH** | System generates a time-bound sequence of build projects. Each project maps to one or more gaps and produces a publishable artifact. | Week-by-week build plan with project cards |
| 5 | **TRACK & SHIP** | User completes projects and marks them done. System updates the gap map and adjusts remaining plan based on actual output. | Evolving portfolio page and updated gap visualization |

### 4.2 Key Features (MVP)

**F1: Target Context Ingestion**
- Accept URL (syllabus, job posting, program page), uploaded document, or free-text description
- Parse and extract: required competencies, topics, tools, collaboration expectations, evaluation criteria
- Output: Structured target profile with weighted competency areas

**F2: Current State Assessment**
- Input sources: GitHub profile URL, uploaded resume/CV, publication list, blog/Substack URL, free-text self-assessment
- Map user evidence to target competency dimensions using semantic similarity
- Output: Competence profile with evidence annotations

**F3: Gap Visualization (The Diff View)**
- **Green (Strong Overlap):** User has demonstrated evidence in this area. Ready to contribute.
- **Yellow (Adjacent Possible):** User has related skills. 1–2 build projects away from competence.
- **Red (Significant Gap):** Limited evidence. Needs sustained, focused building.
- The gap map is the product's signature interface, inspired by GitHub's diff view but applied to human capabilities.

**F4: Build Path Generator**
- Generate concrete project briefs: what to build, what to publish, where to share
- Each project is time-estimated, maps to specific gaps, and produces a defined artifact type (blog post, code repo, analysis notebook, paper draft)
- Constraint-aware: respects user's available time, existing commitments, and budget
- Projects are sequenced to build on each other (scaffolded progression)

**F5: Portfolio Tracker**
- Track completed projects and their published outputs
- Dynamically update the gap map as artifacts are shipped
- Generate a shareable portfolio page that demonstrates readiness for the target context
- Provide a "readiness score" that evolves with each shipped artifact

---

## 5. Technical Architecture

### 5.1 System Components

| Layer | Technology | Purpose | Notes |
|-------|-----------|---------|-------|
| Frontend | Next.js + React + Tailwind | Dashboard, gap map, project cards, portfolio | Mobile-responsive; artifact-first design |
| Backend API | Python / FastAPI | Orchestration, LLM calls, gap computation | Async processing for heavy analysis |
| LLM Layer | Claude API (Sonnet/Opus) | Context parsing, gap analysis, project generation, writing scaffolding | Structured output with tool use |
| Embeddings | pgvector / Voyage AI | Semantic similarity between user evidence and target competencies | Cosine similarity for gap scoring |
| Database | PostgreSQL + Supabase | User profiles, target contexts, gap states, project tracking | Row-level security for multi-user |
| Deployment | Vercel + Railway | Frontend hosting, backend services | Low-cost, scalable from day one |
| Integrations | GitHub, Google Scholar, web scraping | Ingest user evidence and target context from external sources | OAuth for GitHub; API for Scholar |

### 5.2 Data Model (Core Entities)

| Entity | Key Fields | Relationships |
|--------|------------|---------------|
| User | id, name, email, github_url, portfolio_url | Has many: DiffSessions, Artifacts |
| TargetContext | id, source_url, parsed_competencies[], deadline, context_type | Belongs to: DiffSession |
| CompetencyArea | id, name, description, weight, embedding_vector | Belongs to: TargetContext; Has many: GapScores |
| DiffSession | id, user_id, target_id, created_at, status | Has many: GapScores, BuildProjects |
| GapScore | id, competency_id, score (0–1), status (green/yellow/red), evidence[] | Belongs to: DiffSession, CompetencyArea |
| BuildProject | id, title, description, estimated_hours, artifact_type, target_gaps[], sequence_order | Belongs to: DiffSession; Closes: GapScores |
| Artifact | id, project_id, type, url, published_at, status | Belongs to: BuildProject, User |

---

## 6. Founding Use Case: SFI CSSS Preparation

### 6.1 Target Context
- **Program:** Santa Fe Institute Complex Systems Summer School
- **Dates:** June 8 – July 4, 2025 (4 weeks, full-time, residential)
- **Prep Window:** ~3 months (March–May 2025)
- **Participants:** 50–60 graduate students, postdocs, and professionals from diverse disciplines

### Core Topics (Target Competencies):

| Topic | Estimated Gap | Bridge from Peipei's Work |
|-------|---------------|---------------------------|
| Nonlinear Dynamics & Chaos | Medium | OR math foundation helps; need dynamical systems specifics. Apply to ADL time-series patterns in senior living data |
| Scaling Theory | Medium-High | New conceptual territory. Analyze scaling in 4.4M ADL records; power law distributions |
| Information Theory | Low-Medium | ML background provides foundation. Entropy measures in behavior prediction models |
| Networks | Low | Graph/network analysis is familiar. Facility interaction networks from ADL data |
| Agent-Based Models | Medium | Conceptually familiar from AI agents work; need formal ABM methodology. Model senior behavior as agents; bridge to Alive Agent Lab work |
| Adaptation & Evolution | Medium-High | Biological evolution concepts are newer. Frame behavior adaptation in senior populations as evolutionary dynamics |
| Machine Learning | Low | Core strength. Direct application of existing expertise |

### 6.2 Proposed 12-Week Build Plan
Each week produces at least one publishable artifact. The plan bridges from Peipei's existing strengths (ML, data science, behavior analysis) toward SFI's core competency expectations:

**Weeks 1–4: Foundation Bridges**
- Theme: Apply complex systems lenses to your existing senior living dataset
- W1: Network analysis of resident interactions from ADL data. Artifact: GitHub repo + Substack post.
- W2: Information-theoretic analysis of behavior predictability. Artifact: Jupyter notebook + blog post.
- W3: Time-series analysis using nonlinear dynamics tools (Lyapunov, phase space). Artifact: Technical write-up.
- W4: Scaling analysis: Do ADL patterns follow power laws? Artifact: Short paper draft.

**Weeks 5–8: Methodology Deep-Dives**
- Theme: Build working implementations of core complex systems methods
- W5: Agent-based model of fall risk in senior facilities. Artifact: NetLogo/Mesa model + documentation.
- W6: Evolutionary dynamics simulation: behavior adaptation over time. Artifact: Interactive visualization.
- W7: Multi-scale analysis: individual vs. population-level behavior patterns. Artifact: Research note.
- W8: Integrate findings: complex systems framework for senior health. Artifact: Comprehensive Substack essay.

**Weeks 9–12: Collaboration Readiness**
- Theme: Produce collaboration-ready artifacts and refine research questions
- W9: Draft a CSSS-style research project proposal. Artifact: 2-page research proposal.
- W10: Build an interactive dashboard combining all analyses. Artifact: Deployed web app.
- W11: Write a literature review connecting your work to SFI research themes. Artifact: Review paper draft.
- W12: Final portfolio assembly + readiness assessment. Artifact: Portfolio page + self-evaluation.

---

## 7. MVP Scope and Development Milestones

### 7.1 MVP Definition
The MVP focuses on the founding use case (SFI prep) while building generalizable infrastructure. Scope is deliberately constrained to a functional end-to-end flow with one user (Peipei) as the primary tester.

| In Scope (MVP) | Out of Scope (Post-MVP) |
|----------------|-------------------------|
| Single target context ingestion (URL + text) | Multi-target comparison |
| Manual + AI-assisted state assessment | Automated GitHub/publication parsing |
| Gap visualization (color-coded map) | Granular gap scoring with confidence intervals |
| AI-generated build path (12-week plan) | Dynamic re-planning based on completion |
| Project tracking with manual updates | Automated artifact detection and scoring |
| Basic portfolio page generation | Social sharing, public profiles, community |

### 7.2 Development Milestones

| Milestone | Timeline | Deliverable | Success Metric |
|-----------|----------|-------------|----------------|
| M0 | Week 1 | Interactive demo (React artifact) showing gap map + build plan for SFI use case | Partner can interact with and understand the concept |
| M1 | Weeks 2–3 | Working target ingestion + gap analysis backend with Claude API integration | Can process any URL and produce a gap analysis |
| M2 | Weeks 4–5 | Full pipeline: ingest → assess → diff → build path → tracking | End-to-end flow works for founding use case |
| M3 | Weeks 6–8 | Portfolio page, readiness scoring, progress tracking dashboard | Peipei actively using DIFF for SFI prep |

---

## 8. Budget and Resources

### 8.1 Cost Estimate (MVP)

| Item | Monthly Cost | 3-Month Total | Notes |
|------|--------------|---------------|-------|
| Claude API (Sonnet + Opus) | $30–$80 | $90–$240 | Gap analysis + project generation |
| Vercel (Frontend) | $0–$20 | $0–$60 | Free tier likely sufficient |
| Railway (Backend) | $5–$20 | $15–$60 | FastAPI + PostgreSQL |
| Supabase (Database) | $0–$25 | $0–$75 | Free tier for MVP |
| Domain + Misc | $5 | $15 | diff.app or similar |
| **TOTAL** | **$40–$150** | **$120–$450** | |

### 8.2 Team & Time

| Role | Person | Time Commitment |
|------|--------|-----------------|
| Product + Engineering | Peipei (founder, primary builder) | 10–15 hrs/week on product; remaining hours on SFI prep (which IS the product validation) |
| AI Pair Programmer | Claude (via claude.ai + Claude Code) | Continuous — code generation, content scaffolding, gap analysis |
| Strategic Partner | TBD (co-founder / advisor) | Weekly sync; product direction and go-to-market |

---

## 9. Success Metrics

### 9.1 Founding Use Case Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Artifacts Shipped | 12+ publishable artifacts in 12 weeks | Count of published blog posts, repos, papers |
| Gap Closure Rate | 80%+ of yellow gaps move to green by Week 12 | Gap map progression over time |
| SFI Performance | Meaningful contribution to group research project | Post-program self/peer assessment |
| Anxiety Reduction | Subjective confidence increases from baseline | Weekly 1–10 confidence rating |

### 9.2 Product Metrics (Post-MVP)

| Metric | Target | Timeframe |
|--------|--------|-----------|
| Users (beta) | 50 active users | 3 months post-launch |
| Completion Rate | 40%+ complete full build path | First cohort |
| Artifact Publication | Average 6+ artifacts per user per gap session | Ongoing |
| NPS | 50+ | Quarterly |

---

## 10. Risks and Mitigations

| Risk | Severity | Description | Mitigation |
|------|----------|-------------|------------|
| Gap analysis accuracy | High | LLM-generated gap assessments may over- or under-estimate readiness | Human-in-the-loop validation; calibrate against founding use case outcomes |
| Scope creep | Medium | Building the product competes with using it for SFI prep | Product building IS SFI prep (recursive design); strict MVP scope |
| Single-user bias | Medium | Designing for one user may not generalize | Abstract patterns early; test with 2–3 beta users in parallel |
| LLM cost scaling | Low | Heavy LLM usage per gap analysis could be expensive at scale | Cache common patterns; use Haiku for simple tasks, Opus for complex analysis |

---

## 11. The Recursive Insight

DIFF is designed to be self-validating. The founding use case creates a recursive loop where building the product, using the product, and preparing for SFI are the same activity:

| Activity | Product Value | SFI Prep Value |
|----------|---------------|----------------|
| Building DIFF's gap analysis engine | Core product feature | Studying complex systems through implementation |
| Using DIFF to generate a build path | Product validation + user testing | Structured preparation plan for CSSS |
| Publishing weekly artifacts on Substack | Content marketing + case study | Portfolio demonstrating complex systems fluency |
| Sharing code + analyses on GitHub | Open-source credibility | Evidence of computational skills for collaborators |
| Documenting the journey | "I Don't Know Yet, So I Learn" content series | Meta-learning artifact for CSSS discussions |

This recursion is the product's deepest competitive advantage. No course, bootcamp, or AI tutor creates this kind of aligned incentive structure where every minute spent is simultaneously product development, capability building, content creation, and portfolio construction.

---

**— End of Document —**
