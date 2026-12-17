/**
 * 401 Unauthorized — Sarthi
 * Authentication required page with bilingual support.
 */

import { getMessage } from '@/lib/messages';
import Link from 'next/link';
import { BigButton } from '@/components/ui/BigButton';

export default function Unauthorized() {
  const language = 'en';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mb-2">
        401
      </h1>
      <p className="text-xl text-[var(--color-text-secondary)] mb-8">
        Unauthorized — Please sign in to continue.
      </p>
      <Link href="/login">
        <BigButton size="large" variant="primary" fullWidth>
          Sign In
        </BigButton>
      </Link>
    </div>
  );
}
