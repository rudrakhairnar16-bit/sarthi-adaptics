/**
 * Login Page — Sarthi
 * Simple email/password-free login: user enters ID and role.
 * For demo/hackathon purposes only — production uses proper auth provider.
 */

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BigButton } from '@/components/ui';

function getRedirectFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('redirect');
}

export default function Login() {
  const [error, setError] = useState<string | null>(null);
  const redirect = getRedirectFromUrl();
  const defaultRole = redirect === '/caregiver' ? 'caregiver' : 'elder';

  function redirectToFor(selectedRole: string | null) {
    if (redirect) return redirect;
    if (selectedRole === 'caregiver' || selectedRole === 'doctor') return '/caregiver';
    if (selectedRole === 'elder') return '/elder';
    return '/';
  }

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const userId = formData.get('userId');
    const roleVal = formData.get('role');

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, role: roleVal }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        window.location.href = redirectToFor(roleVal as string | null);
      } else {
        setError(data.message || 'Invalid login. Try elder1 or caregiver1.');
      }
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const registerRedirect = redirect ? `?redirect=${encodeURIComponent(redirect)}` : '';

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center max-w-md mx-auto">
      <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mb-4">
        Sarthi
      </h1>
      <p className="text-lg text-[var(--color-text-secondary)] mb-8">
        Sign in to continue
      </p>

      {error && (
        <div className="mb-6 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="w-full space-y-4">
        <div className="flex flex-col items-start gap-2 text-left">
          <label className="font-medium text-[var(--color-text-primary)]">
            User ID
          </label>
          <input
            name="userId"
            placeholder="e.g., elder1, caregiver1"
            className="w-full p-3 text-lg border border-[var(--color-border-light)] rounded-xl bg-[var(--color-bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]"
            required
          />
        </div>

        <div className="flex flex-col items-start gap-2 text-left">
          <label className="font-medium text-[var(--color-text-primary)]">
            Role
          </label>
          <select
            name="role"
            defaultValue={defaultRole}
            className="w-full p-3 text-lg border border-[var(--color-border-light)] rounded-xl bg-[var(--color-bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]"
          >
            <option value="elder">Elder</option>
            <option value="caregiver">Caregiver</option>
          </select>
        </div>

        <BigButton size="xl" variant="primary" fullWidth type="submit" loading={loading}>
          Sign In
        </BigButton>
      </form>

      <Link href="/" className="mt-4 text-[var(--color-text-muted)] text-sm underline underline-offset-4 hover:opacity-80">
        ← Back to home
      </Link>

      <div className="mt-8 p-4 rounded-xl bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] text-sm text-left space-y-2">
        <p className="font-medium">Demo accounts:</p>
        <p>elder1 — Kamla Ben (elder)</p>
        <p>caregiver1 — Rahul (caregiver)</p>
      </div>

      <div className="mt-6 text-[var(--color-text-muted)] text-sm">
        Don&apos;t have an account? &nbsp;
        <a
          href={`/register${registerRedirect}`}
          className="text-[var(--color-brand-primary)] font-medium underline underline-offset-4 hover:opacity-80"
        >
          Register
        </a>
      </div>
    </div>
  );
}
