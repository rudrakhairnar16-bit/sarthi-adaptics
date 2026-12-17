/**
 * 500 Error Boundary — Sarthi
 * Catches unexpected errors in route segments and shows a recovery UI.
 */

'use client';

import { getMessage } from '@/lib/messages';
import Link from 'next/link';
import { BigButton } from '@/components/ui/BigButton';

export default function Error({ reset }: { reset: () => void }) {
  const language = 'en';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mb-2">
        500
      </h1>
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
    </div>
  );
}
