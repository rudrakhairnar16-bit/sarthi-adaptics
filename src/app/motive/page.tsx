/**
 * Motive Page — Sarthi
 * Explains the "why" behind Sarthi — no login required.
 */

import Link from 'next/link';
import { BigButton } from '@/components/ui';

export default function MotivePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[var(--color-brand-primary)] text-white rounded-lg"
      >
        Skip to main content
      </a>

      {/* Top Navigation */}
      <nav
        aria-label="Primary"
        className="border-b border-[var(--color-border-light)] bg-[var(--color-bg-primary)] px-4 py-3"
      >
        <div className="container mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-[var(--color-text-primary)]">
            <span className="w-8 h-8 rounded-full bg-[var(--color-brand-primary)] flex items-center justify-center text-white text-lg font-bold">
              S
            </span>
            Sarthi Adaptics
          </Link>
          <Link
            href="/"
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </nav>

      <main id="main-content" className="flex-1 container mx-auto px-4 py-12 max-w-3xl">
        <header className="text-center mb-16">
          <h1 className="font-display font-medium leading-[1.05] mb-6 text-[var(--color-text-primary)] text-3xl lg:text-4xl">
            Our Motive
          </h1>
          <p className="text-lg lg:text-xl text-[var(--color-text-secondary)] leading-relaxed">
            Why Sarthi exists — and why it matters.
          </p>
        </header>

        <section className="space-y-12" aria-labelledby="motive-heading">
          <h2 id="motive-heading" className="font-medium text-[var(--color-text-primary)] text-2xl mb-4">
            The Problem
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <article className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-xl p-6">
              <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-3">Alarms don&apos;t see barriers</h3>
              <p className="text-[var(--color-text-secondary)]">
                Most medication apps only remind. They don&apos;t ask <em>why</em> a dose was missed — side effect,
                cost, swallowing difficulty, fear, or simply &ldquo;I feel fine today.&rdquo;
              </p>
            </article>
            <article className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-xl p-6">
              <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-3">Caregivers learn too late</h3>
              <p className="text-[var(--color-text-secondary)]">
                By the time a pattern emerges (3 missed BP doses = dizziness risk), the elder may already be in
                crisis. No structured way to capture why, assign what to do, or track whether it worked.
              </p>
            </article>
          </div>
        </section>

        <section className="space-y-12" aria-labelledby="solution-heading">
          <h2 id="solution-heading" className="font-medium text-[var(--color-text-primary)] text-2xl mb-4">
            The Sarthi Approach
          </h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] flex items-center justify-center text-xl font-bold">
                1
              </span>
              <div>
                <h3 className="font-medium text-[var(--color-text-primary)] text-lg mb-2">Ask Why, Not Just That</h3>
                <p className="text-[var(--color-text-secondary)]">
                  When a dose is skipped, Sarthi asks why — by voice, text, or 7 tap cards. AI classifies into 7
                  barrier categories with explainable, deterministic fallbacks.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] flex items-center justify-center text-xl font-bold">
                2
              </span>
              <div>
                <h3 className="font-medium text-[var(--color-text-primary)] text-lg mb-2">Caregiver Action Loop</h3>
                <p className="text-[var(--color-text-secondary)]">
                  Every barrier creates a structured caregiver alert. Caregivers act (call, refill, adjust,
                  escalate) and the resolution is tracked with timestamps and follow-up dates.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] flex items-center justify-center text-xl font-bold">
                3
              </span>
              <div>
                <h3 className="font-medium text-[var(--color-text-primary)] text-lg mb-2">Elder Sees It&rsquo;s Handled</h3>
                <p className="text-[var(--color-text-secondary)]">
                  The elder sees a resolution badge on their medicine — Resolved, In Progress, or Escalated — so
                  they know someone is handling it. Reduces anxiety, builds trust, improves adherence.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-12" aria-labelledby="safety-heading">
          <h2 id="safety-heading" className="font-medium text-[var(--color-text-primary)] text-2xl mb-4">
            Safety First, Always
          </h2>
          <ul className="space-y-4 text-[var(--color-text-secondary)]">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 text-[var(--color-brand-primary)] font-bold" aria-hidden="true">✓</span>
              <span>AI never changes doses or schedules — all AI outputs are drafts requiring human confirmation.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 text-[var(--color-brand-primary)] font-bold" aria-hidden="true">✓</span>
              <span>Side effects trigger urgent doctor alerts with &ldquo;do not stop on your own&rdquo; messaging.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 text-[var(--color-brand-primary)] font-bold" aria-hidden="true">✓</span>
              <span>Works offline — deterministic fallbacks when AI is unavailable.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 text-[var(--color-brand-primary)] font-bold" aria-hidden="true">✓</span>
              <span>Not a medical device. Always consult your doctor.</span>
            </li>
          </ul>
        </section>

        <div className="mt-16 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-[var(--color-brand-primary)] font-medium hover:underline">
            <span aria-hidden="true">←</span> Back to Home
          </Link>
        </div>
      </main>
    </div>
  );
}
