/**
 * Global Error Boundary — Sarthi
 * Catches errors in the root layout and shows a recovery UI outside <html><body>.
 */

'use client';

import { getMessage } from '@/lib/messages';
import Link from 'next/link';
import { BigButton } from '@/components/ui/BigButton';

export default function GlobalError({ reset }: { reset: () => void }) {
  const language = 'en';

  return (
    <html lang="en">
      <body className="min-h-full flex flex-col items-center justify-center p-6 text-center bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        <h1 className="text-4xl font-bold mb-2">500</h1>
        <p className="text-xl text-[var(--color-text-secondary)] mb-8">
          {getMessage('somethingWentWrong', language)}
        </p>
        <div className="flex gap-3">
          <button onClick={reset} className="mt-0">
            <BigButton size="large" variant="primary">
              Try again
            </BigButton>
          </button>
          <Link href="/elder">
            <BigButton size="large" variant="secondary">
              {getMessage('goHome', language)}
            </BigButton>
          </Link>
        </div>
      </body>
    </html>
  );
}
