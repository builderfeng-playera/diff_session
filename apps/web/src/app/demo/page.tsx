export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
            <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
              DIFF Demo
            </h1>
            <p className="text-lg text-muted-foreground">
              This demo page will showcase the gap analysis and build path visualization.
            </p>
          </div>

          <div className="space-y-8">
            {/* Gap Map Section */}
            <section className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Gap Map
              </h2>
              <p className="text-muted-foreground mb-4">
                The GapMap component will display competency gaps color-coded by status:
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded border border-gap-green bg-gap-green-light p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gap-green">Green</span>
                    <span className="text-sm text-muted-foreground">Ready</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Competencies you're already strong in
                  </p>
                </div>
                <div className="rounded border border-gap-yellow bg-gap-yellow-light p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gap-yellow">Yellow</span>
                    <span className="text-sm text-muted-foreground">Needs Work</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Areas that need some development
                  </p>
                </div>
                <div className="rounded border border-gap-red bg-gap-red-light p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gap-red">Red</span>
                    <span className="text-sm text-muted-foreground">Critical Gap</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Major gaps requiring focused attention
                  </p>
                </div>
              </div>
            </section>

            {/* Build Timeline Section */}
            <section className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Build Timeline
              </h2>
              <p className="text-muted-foreground mb-4">
                The BuildTimeline component will show a week-by-week plan with projects designed to close identified gaps.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4 border-l-2 border-diff-coral pl-4">
                  <div className="flex-shrink-0 w-2 h-2 rounded-full bg-diff-coral mt-2"></div>
                  <div>
                    <h3 className="font-semibold text-foreground">Week 1-2: Foundation</h3>
                    <p className="text-sm text-muted-foreground">
                      Build foundational projects to establish core competencies
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 border-l-2 border-diff-blue pl-4">
                  <div className="flex-shrink-0 w-2 h-2 rounded-full bg-diff-blue mt-2"></div>
                  <div>
                    <h3 className="font-semibold text-foreground">Week 3-6: Development</h3>
                    <p className="text-sm text-muted-foreground">
                      Focus on closing yellow and red gaps through targeted projects
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 border-l-2 border-gap-green pl-4">
                  <div className="flex-shrink-0 w-2 h-2 rounded-full bg-gap-green mt-2"></div>
                  <div>
                    <h3 className="font-semibold text-foreground">Week 7-12: Mastery</h3>
                    <p className="text-sm text-muted-foreground">
                      Advanced projects to demonstrate mastery and build portfolio
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Progress Ring Section */}
            <section className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Overall Progress
              </h2>
              <p className="text-muted-foreground mb-4">
                The ProgressRing component will visualize overall readiness and completion status.
              </p>
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <svg className="transform -rotate-90 w-32 h-32">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      className="text-muted"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * 0.35}`}
                      className="text-diff-coral"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-foreground">35%</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Back to Home */}
            <div className="flex justify-center pt-8">
              <a
                href="/"
                className="rounded-md bg-diff-navy px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-diff-navy/90"
              >
                Back to Home
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
