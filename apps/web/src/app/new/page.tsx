'use client';

import { useState, useEffect } from 'react';
import { createTarget, parseTarget, getTarget, getTargetCompetencies, type TargetContextResponse, type ParseTargetResponse, type CompetencyArea } from '@/lib/api';

export default function NewDiffPage() {
  const [step, setStep] = useState(1);
  const [targetUrl, setTargetUrl] = useState('');
  const [targetText, setTargetText] = useState('');
  const [useUrl, setUseUrl] = useState(true);
  const [targetTitle, setTargetTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdTarget, setCreatedTarget] = useState<TargetContextResponse | null>(null);
  const [parsedData, setParsedData] = useState<ParseTargetResponse | null>(null);
  const [isParsing, setIsParsing] = useState(false);

  const steps = [
    { number: 1, title: 'Define Target' },
    { number: 2, title: 'Review Competencies' },
    { number: 3, title: 'Self-Assessment' },
    { number: 4, title: 'Set Constraints' },
    { number: 5, title: 'Launch Analysis' },
  ];

  // Auto-parse when entering step 2
  useEffect(() => {
    if (step === 2 && createdTarget && !parsedData && !isParsing) {
      handleParseTarget();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const handleParseTarget = async () => {
    if (!createdTarget) return;
    
    setIsParsing(true);
    setError(null);

    try {
      // First check if target is already parsed
      const target = await getTarget(createdTarget.id);
      
      if (target.parsed_data) {
        // Already parsed - fetch competencies from database
        const competencies = await getTargetCompetencies(createdTarget.id);
        const parsedDataFromTarget: ParseTargetResponse = {
          target_id: target.id,
          parsed_data: target.parsed_data as any,
          competencies: competencies,
          summary: target.parsed_data?.summary || '',
          total_competencies: competencies.length,
        };
        setParsedData(parsedDataFromTarget);
      } else {
        // Not parsed yet - call parse endpoint
        const parsed = await parseTarget(createdTarget.id);
        setParsedData(parsed);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse target');
    } finally {
      setIsParsing(false);
    }
  };

  const handleNext = async () => {
    if (step === 1) {
      // Step 1: Create target
      setError(null); // Clear previous errors
      
      // Validation
      if (!targetTitle.trim()) {
        setError('Please name your project or performance target (Step 1)');
        return;
      }
      
      if (useUrl && !targetUrl.trim()) {
        setError('Please provide a URL link (Step 2)');
        return;
      }
      
      if (!useUrl && !targetText.trim()) {
        setError('Please provide a description of your target (Step 2)');
        return;
      }

      // Additional validation for URL format
      if (useUrl && targetUrl.trim()) {
        try {
          new URL(targetUrl.trim());
        } catch {
          setError('Please enter a valid URL (e.g., https://example.com/page)');
          return;
        }
      }

      setIsLoading(true);

      try {
        const target = await createTarget({
          title: targetTitle.trim(),
          source_url: useUrl ? targetUrl.trim() : undefined,
          source_text: useUrl ? undefined : targetText.trim(),
          context_type: 'custom',
        });
        
        setCreatedTarget(target);
        setStep(2);
      } catch (err) {
        console.error('Error creating target:', err);
        const errorMessage = err instanceof Error ? err.message : 'Failed to create target';
        
        // Provide more helpful error messages
        if (errorMessage.includes('fetch') || errorMessage.includes('Failed to fetch')) {
          setError('Cannot connect to the API server. Please ensure:\n1. The backend API is running on port 8000\n2. Supabase is configured (see SETUP_SUPABASE.md)');
        } else if (errorMessage.includes('Supabase') || errorMessage.includes('database')) {
          setError('Database connection error. Please check Supabase configuration (see SETUP_SUPABASE.md)');
        } else {
          setError(errorMessage);
        }
      } finally {
        setIsLoading(false);
      }
    } else if (step < 5) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold tracking-tight text-foreground mb-2">
              Create New Diff Session
            </h1>
            <p className="text-lg text-muted-foreground">
              Analyze the gap between your current capabilities and your target performance context
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {steps.map((s, index) => (
                <div key={s.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        step >= s.number
                          ? 'bg-diff-coral text-white'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {s.number}
                    </div>
                    <span
                      className={`mt-2 text-xs text-center ${
                        step >= s.number ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {s.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`h-1 flex-1 mx-2 ${
                        step > s.number ? 'bg-diff-coral' : 'bg-muted'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="rounded-lg border border-border bg-card p-8 shadow-sm">
            {/* Step 1: Enter Target */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold text-foreground">
                    Step 1: Define Your Target
                  </h2>
                  <p className="text-muted-foreground mt-2">
                    Tell us about the project or performance context you want to prepare for
                  </p>
                </div>

                {error && (
                  <div className="rounded-md bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4">
                    <p className="text-sm font-medium text-red-800 dark:text-red-200 mb-1">Error</p>
                    <p className="text-sm text-red-700 dark:text-red-300 whitespace-pre-line">{error}</p>
                    {(error.includes('fetch') || error.includes('API server') || error.includes('Supabase')) && (
                      <div className="mt-3 pt-3 border-t border-red-200 dark:border-red-800">
                        <p className="text-xs font-medium text-red-800 dark:text-red-200 mb-1">Setup Required:</p>
                        <ul className="text-xs text-red-700 dark:text-red-300 list-disc list-inside space-y-1">
                          <li>Start Docker Desktop</li>
                          <li>Run: <code className="bg-red-100 dark:bg-red-900/30 px-1 rounded">./setup_supabase.sh</code></li>
                          <li>Update <code className="bg-red-100 dark:bg-red-900/30 px-1 rounded">apps/api/.env</code> with service role key</li>
                          <li>See <code className="bg-red-100 dark:bg-red-900/30 px-1 rounded">SETUP_SUPABASE.md</code> for details</li>
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      1. Name the project or performance *
                    </label>
                    <p className="text-xs text-muted-foreground mb-2">
                      Give your target a clear, descriptive name
                    </p>
                    <input
                      type="text"
                      value={targetTitle}
                      onChange={(e) => setTargetTitle(e.target.value)}
                      placeholder="e.g., SFI Complex Systems Summer School, Senior Data Scientist Role, Research Collaboration on AI Safety"
                      className="w-full px-4 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-diff-coral"
                      disabled={isLoading}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      2. Provide description or link *
                    </label>
                    <p className="text-xs text-muted-foreground mb-3">
                      Share details about what this project or performance requires. You can paste a URL or type/paste a description.
                    </p>
                    
                    <div className="flex gap-4 mb-4">
                      <button
                        type="button"
                        onClick={() => {
                          setUseUrl(true);
                          setTargetText(''); // Clear text when switching to URL
                        }}
                        disabled={isLoading}
                        className={`px-4 py-2 rounded-md font-medium transition-colors ${
                          useUrl
                            ? 'bg-diff-coral text-white'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        Link (URL)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUseUrl(false);
                          setTargetUrl(''); // Clear URL when switching to text
                        }}
                        disabled={isLoading}
                        className={`px-4 py-2 rounded-md font-medium transition-colors ${
                          !useUrl
                            ? 'bg-diff-coral text-white'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        Description (Text)
                      </button>
                    </div>

                    {useUrl ? (
                      <div>
                        <label className="block text-xs font-medium text-muted-foreground mb-2">
                          Paste a URL to the job posting, program description, or related page
                        </label>
                        <input
                          type="url"
                          value={targetUrl}
                          onChange={(e) => setTargetUrl(e.target.value)}
                          placeholder="https://example.com/job-posting or https://example.com/program-description"
                          className="w-full px-4 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-diff-coral"
                          disabled={isLoading}
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          We'll fetch and analyze the content from this URL
                        </p>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-medium text-muted-foreground mb-2">
                          Describe the project, program, role, or performance context
                        </label>
                        <textarea
                          value={targetText}
                          onChange={(e) => setTargetText(e.target.value)}
                          placeholder="Example:&#10;&#10;The Santa Fe Institute Complex Systems Summer School is a 4-week intensive program covering:&#10;- Nonlinear dynamics and chaos theory&#10;- Network science and graph theory&#10;- Agent-based modeling&#10;&#10;Participants work in teams on research projects applying complex systems thinking to real-world problems. Requirements include strong quantitative background, Python programming experience, and ability to work in interdisciplinary teams."
                          rows={10}
                          className="w-full px-4 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-diff-coral font-mono text-sm"
                          disabled={isLoading}
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          Include key topics, requirements, skills needed, or any relevant details
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Review Competencies */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-foreground">
                  Step 2: Review Parsed Competencies
                </h2>
                <p className="text-muted-foreground">
                  Review the competencies extracted from your target context
                </p>

                {error && (
                  <div className="rounded-md bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4">
                    <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
                  </div>
                )}

                {isParsing && (
                  <div className="rounded border border-border bg-muted/50 p-6 text-center">
                    <p className="text-sm text-muted-foreground">
                      Analyzing target context and extracting competencies...
                    </p>
                  </div>
                )}

                {parsedData && (
                  <div className="space-y-6">
                    {/* Summary */}
                    {parsedData.summary && (
                      <div className="rounded-lg border border-border bg-card p-6">
                        <h3 className="text-lg font-semibold text-foreground mb-2">Summary</h3>
                        <p className="text-sm text-muted-foreground">{parsedData.summary}</p>
                      </div>
                    )}

                    {/* Competencies List */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-foreground">
                        Competency Areas ({parsedData.total_competencies})
                      </h3>
                      {parsedData.competencies.map((comp, idx) => (
                        <div
                          key={comp.id}
                          className="rounded-lg border border-border bg-card p-6 space-y-3"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="text-base font-semibold text-foreground">
                                {comp.name}
                              </h4>
                              <p className="text-sm text-muted-foreground mt-1">
                                {comp.description}
                              </p>
                            </div>
                            <div className="ml-4 text-right">
                              <div className="text-xs text-muted-foreground">Weight</div>
                              <div className="text-sm font-medium text-foreground">
                                {(comp.weight * 100).toFixed(0)}%
                              </div>
                            </div>
                          </div>

                          {comp.prerequisites.length > 0 && (
                            <div>
                              <div className="text-xs font-medium text-muted-foreground mb-1">
                                Prerequisites:
                              </div>
                              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                {comp.prerequisites.map((prereq, i) => (
                                  <li key={i}>{prereq}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {comp.evidence_signals.length > 0 && (
                            <div>
                              <div className="text-xs font-medium text-muted-foreground mb-1">
                                Evidence Signals:
                              </div>
                              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                {comp.evidence_signals.map((signal, i) => (
                                  <li key={i}>{signal}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Collaboration & Evaluation */}
                    {parsedData.parsed_data.collaboration_expectations && (
                      <div className="rounded-lg border border-border bg-card p-6">
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          Collaboration Expectations
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {parsedData.parsed_data.collaboration_expectations}
                        </p>
                      </div>
                    )}

                    {parsedData.parsed_data.evaluation_criteria &&
                      parsedData.parsed_data.evaluation_criteria.length > 0 && (
                        <div className="rounded-lg border border-border bg-card p-6">
                          <h3 className="text-lg font-semibold text-foreground mb-2">
                            Evaluation Criteria
                          </h3>
                          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                            {parsedData.parsed_data.evaluation_criteria.map((criterion, i) => (
                              <li key={i}>{criterion}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                  </div>
                )}

                {!isParsing && !parsedData && !error && (
                  <div className="rounded border border-border bg-muted/50 p-6">
                    <p className="text-sm text-muted-foreground italic">
                      No parsed data available. Please wait for parsing to complete.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Self-Assessment */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-foreground">
                  Step 3: Self-Assessment
                </h2>
                <p className="text-muted-foreground">
                  Rate your current level for each competency area
                </p>
                <div className="rounded border border-border bg-muted/50 p-6">
                  <p className="text-sm text-muted-foreground italic">
                    Self-assessment questionnaire will be implemented with the backend API integration.
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Set Constraints */}
            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-foreground">
                  Step 4: Set Prep Dates and Constraints
                </h2>
                <p className="text-muted-foreground">
                  Define your timeline and constraints for the build plan
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Target Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-diff-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Hours per Week Available
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="40"
                      placeholder="10"
                      className="w-full px-4 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-diff-coral"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Review and Launch */}
            {step === 5 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-foreground">
                  Step 5: Review and Launch Analysis
                </h2>
                <p className="text-muted-foreground">
                  Review your inputs and launch the gap analysis
                </p>
                <div className="rounded border border-border bg-muted/50 p-6 space-y-4">
                  <div>
                    <span className="text-sm font-medium text-foreground">Target:</span>
                    <p className="text-sm text-muted-foreground mt-1">
                      {useUrl ? targetUrl || 'Not set' : targetText || 'Not set'}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground italic">
                      Analysis will be launched when backend API is integrated.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <button
                onClick={handleBack}
                disabled={step === 1}
                className={`px-6 py-2 rounded-md font-medium ${
                  step === 1
                    ? 'bg-muted text-muted-foreground cursor-not-allowed'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                Back
              </button>
              <button
                onClick={handleNext}
                disabled={isLoading}
                className="px-6 py-2 rounded-md font-medium bg-diff-coral text-white hover:bg-diff-coral/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Processing...' : step === 5 ? 'Launch Analysis' : 'Next'}
              </button>
            </div>
          </div>

          {/* Back to Home */}
          <div className="mt-8 text-center">
            <a
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
