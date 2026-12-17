/**
 * 403 Forbidden — Sarthi
 * Access denied page with bilingual support.
 */

import { getMessage } from '@/lib/messages';
import Link from 'next/link';
import { BigButton } from '@/components/ui/BigButton';

export default function Forbidden() {
  const language = 'en';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mb-2">
        403
      </h1>
      <p className="text-xl text-[var(--color-text-secondary)] mb-8">
        Forbidden — You do not have access to this page.
      </p>
      <Link href="/elder">
        <BigButton size="large" variant="primary" fullWidth>
          {getMessage('goHome', language)}
        </BigButton>
      </Link>
    </div>
  );
}
