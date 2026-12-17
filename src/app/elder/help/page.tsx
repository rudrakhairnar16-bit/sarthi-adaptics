/**
 * Elder Help Page — Sarthi
 * SOS / emergency help for elders
 */

'use client';

import Link from 'next/link';

export default function ElderHelp() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
      <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mb-4">
        I Need Help
      </h1>
      <p className="text-xl text-[var(--color-text-secondary)] mb-8">
        If you are experiencing a medical emergency, call emergency services immediately.
      </p>

      <div className="space-y-4 max-w-xl w-full">
        <a
          href="tel:112"
          className="block text-white font-bold py-6 rounded-xl bg-red-600 hover:bg-red-700 min-h-[64px] flex items-center justify-center gap-2"
        >
          <span aria-hidden="true" style={{ fontSize: '2em' }}>🆘</span>
          Emergency Services (112)
        </a>

        <button
          onClick={() => alert('Emergency contact feature coming soon')}
          className="bg-[var(--color-brand-primary)] text-white font-bold py-4 rounded-xl min-h-[64px] w-full"
        >
          Call Your Doctor
        </button>
      </div>

      <Link
        href="/elder"
        className="mt-8 text-[var(--color-brand-primary)] font-medium underline underline-offset-4 hover:opacity-80 text-sm"
      >
        ← Back to Home
      </Link>
      <p className="mt-8 text-[var(--color-text-muted)] text-sm">
        This page is not a substitute for professional medical advice.
      </p>
    </div>
  );
}
