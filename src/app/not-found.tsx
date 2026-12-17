/**
 * 404 Not Found — Sarthi
 * Custom not found page with accessibility and bilingual support.
 */

import { getMessage } from '@/lib/messages';
import Link from 'next/link';
import { BigButton } from '@/components/ui/BigButton';

export default function NotFound({ notFound }: { notFound?: () => void }) {
  const language = 'en';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mb-2">
        404
      </h1>
      <p className="text-xl text-[var(--color-text-secondary)] mb-2">
        {getMessage('pageNotFound', language)}
      </p>
      <p className="text-lg text-[var(--color-text-muted)] mb-8">
        {getMessage('pageNotFoundHint', language)}
      </p>
      <Link href="/elder">
        <BigButton size="large" variant="primary" fullWidth>
          {getMessage('goHome', language)}
        </BigButton>
      </Link>
      {notFound && (
        <button
          onClick={notFound}
          className="mt-4 text-sm text-[var(--color-brand-primary)] hover:underline"
        >
          Try again
        </button>
      )}
    </div>
  );
}
