export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="container mx-auto px-4 py-24 sm:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
              DIFF
            </h1>
            <p className="mt-6 text-xl leading-8 text-muted-foreground sm:text-2xl">
              Close the gap between where you are and where you need to perform.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              An AI-powered system that detects the gap between your current capabilities
              and a target performance context, then generates a build-focused action plan
              to close it through real projects, real publishing, and real portfolio output.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/demo"
                className="rounded-md bg-diff-coral px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-diff-coral/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-diff-coral"
              >
                View Demo
              </a>
              <a
                href="/new"
                className="text-base font-semibold leading-6 text-foreground hover:text-diff-coral"
              >
                Get Started <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl lg:max-w-4xl">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  The Problem
                </h2>
                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                  Every ambitious professional faces moments where they must perform in unfamiliar territory on a deadline: a graduate student entering a new research collaboration, a career changer landing in a new domain, a founder pivoting into an adjacent market. Traditional learning solutions optimize for coverage, not for closing a specific performance gap under real constraints.
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  The Solution
                </h2>
                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                  DIFF treats the knowledge/skill gap itself as a structured, actionable product. It ingests a target context, assesses your current state from your existing work, computes the delta, and generates a time-bound sequence of build projects that each produce a real, publishable artifact. The gap closes not through passive consumption but through deliberate creation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Users Section */}
      <section className="bg-muted/30 py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Built For Ambitious Professionals
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Whether you're transitioning domains, changing careers, or entering adjacent markets
            </p>
          </div>
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 sm:grid-cols-3">
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  The Transitioning Researcher
                </h3>
                <p className="text-sm text-muted-foreground">
                  Graduate students entering unfamiliar domains for collaborations, summer schools, or cross-disciplinary projects. Need concrete build plans that produce portfolio artifacts demonstrating readiness.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  The Career Transitioner
                </h3>
                <p className="text-sm text-muted-foreground">
                  Professionals moving between industries who need to demonstrate competence quickly, often with limited budget. Need targeted project portfolios that bridge specific capability deltas.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  The Ambitious Builder
                </h3>
                <p className="text-sm text-muted-foreground">
                  Founders entering adjacent verticals who need domain fluency while shipping real products. Need structured gap-closing that doubles as market-facing output.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - 5-Stage Pipeline */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A 5-stage pipeline that takes you from target to portfolio
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-4xl">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {/* Stage 1 */}
              <div className="relative">
                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <div className="mb-4 text-2xl font-bold text-diff-navy">1</div>
                  <h3 className="text-lg font-semibold text-foreground">Define Target</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Ingest and parse a target context (URL, document, text)
                  </p>
                </div>
                <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 lg:block">
                  <svg
                    className="h-6 w-6 text-muted-foreground"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>

              {/* Stage 2 */}
              <div className="relative">
                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <div className="mb-4 text-2xl font-bold text-diff-navy">2</div>
                  <h3 className="text-lg font-semibold text-foreground">Assess State</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Build your competence profile from existing work
                  </p>
                </div>
                <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 lg:block">
                  <svg
                    className="h-6 w-6 text-muted-foreground"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>

              {/* Stage 3 */}
              <div className="relative">
                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <div className="mb-4 text-2xl font-bold text-diff-navy">3</div>
                  <h3 className="text-lg font-semibold text-foreground">Compute Diff</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Calculate the delta between target and current state
                  </p>
                </div>
                <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 lg:block">
                  <svg
                    className="h-6 w-6 text-muted-foreground"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>

              {/* Stage 4 */}
              <div className="relative">
                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <div className="mb-4 text-2xl font-bold text-diff-navy">4</div>
                  <h3 className="text-lg font-semibold text-foreground">Build Path</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Generate time-bound build projects that close gaps
                  </p>
                </div>
                <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 lg:block">
                  <svg
                    className="h-6 w-6 text-muted-foreground"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>

              {/* Stage 5 */}
              <div>
                <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
                  <div className="mb-4 text-2xl font-bold text-diff-navy">5</div>
                  <h3 className="text-lg font-semibold text-foreground">Track & Ship</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Monitor progress, update gap map, assemble portfolio
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/50 py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ready to close the gap?
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Start by defining your target and let DIFF build your personalized action plan.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/new"
                className="rounded-md bg-diff-coral px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-diff-coral/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-diff-coral"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
