/**
 * Registration Page — Sarthi
 * Simple account creation: name, user ID, role, language.
 * For demo/hackathon purposes only — production uses proper auth provider.
 */

'use client';

import { useState, Suspense } from 'react';
import { BigButton } from '@/components/ui';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { getMessage } from '@/lib/messages';

export default function Register() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Creating account…</div>}>
      <RegisterContent />
    </Suspense>
  );
}

function RegisterContent() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const msg = (key: string) => getMessage(key, lang);

  async function register(formData: FormData) {
    const name = formData.get('name');
    const userId = formData.get('userId');
    const role = formData.get('role');
    const language = formData.get('language');

    const csrfToken = document.cookie
      .split('; ')
      .find(row => row.startsWith('XSRF-TOKEN='))
      ?.split('=')[1];

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(csrfToken ? { 'X-XSRF-TOKEN': csrfToken } : {}),
      },
      body: JSON.stringify({ userId, role, name, language }),
    });

    const data = await res.json().catch(() => ({}));

    if (res.ok) {
      setSuccess(msg('registerSuccess'));
      setError(null);
      setTimeout(() => {
        window.location.href = redirect;
      }, 1200);
    } else {
      setError(data.error || msg('registerUserExists'));
      setSuccess(null);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center max-w-md mx-auto">
      <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mb-2">
        {msg('registerTitle')}
      </h1>
      <p className="text-lg text-[var(--color-text-secondary)] mb-8">
        {msg('registerSubtitle')}
      </p>

      {success && (
        <div className="mb-6 p-3 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 text-sm">
          {success}
        </div>
      )}

      <div className="w-full mb-4">
        <Link
          href="/"
          className="text-[var(--color-text-secondary)] text-sm hover:text-[var(--color-text-primary)] hover:underline underline-offset-4"
        >
          ← Back to Home
        </Link>
      </div>

      {error && (
        <div className="mb-6 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm">
          {error}
        </div>
      )}

      <form action={register} className="w-full space-y-4">
        <div className="flex flex-col items-start gap-2 text-left">
          <label className="font-medium text-[var(--color-text-primary)]">
            {msg('registerNameLabel')}
          </label>
          <input
            name="name"
            placeholder={msg('registerNamePlaceholder')}
            className="w-full p-3 text-lg border border-[var(--color-border-light)] rounded-xl bg-[var(--color-bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]"
            required
          />
        </div>

        <div className="flex flex-col items-start gap-2 text-left">
          <label className="font-medium text-[var(--color-text-primary)]">
            {msg('registerUserIdLabel')}
          </label>
          <input
            name="userId"
            placeholder={msg('registerUserIdPlaceholder')}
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
            className="w-full p-3 text-lg border border-[var(--color-border-light)] rounded-xl bg-[var(--color-bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]"
          >
            <option value="elder">Elder</option>
            <option value="caregiver">Caregiver</option>
          </select>
        </div>

        <div className="flex flex-col items-start gap-2 text-left">
          <label className="font-medium text-[var(--color-text-primary)]">
            Language
          </label>
          <select
            name="language"
            value={lang}
            onChange={e => setLang(e.target.value as 'en' | 'hi')}
            className="w-full p-3 text-lg border border-[var(--color-border-light)] rounded-xl bg-[var(--color-bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>
        </div>

        <BigButton size="xl" variant="primary" fullWidth type="submit">
          {msg('registerTitle')}
        </BigButton>
      </form>

      <div className="mt-8 p-4 rounded-xl bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] text-sm text-left space-y-2">
        <p className="font-medium">Demo accounts:</p>
        <p>elder1 — Kamla Ben (elder)</p>
        <p>caregiver1 — Rahul (caregiver)</p>
      </div>

      <div className="mt-6 text-[var(--color-text-muted)] text-sm">
        {msg('registerAlreadyHaveAccount')} &nbsp;
        <a
          href={`/login?redirect=${encodeURIComponent(redirect)}`}
          className="text-[var(--color-brand-primary)] font-medium underline underline-offset-4 hover:opacity-80"
        >
          {msg('registerSignInLink')}
        </a>
      </div>
    </div>
  );
}
