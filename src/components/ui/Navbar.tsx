/**
 * Navbar — Sarthi UI Component
 * Persistent shared header used by elder and caregiver layouts.
 * Consistent logo, back navigation, and accessibility controls.
 */

'use client';

import Link from 'next/link';
import { LanguageSwitcher, TextSizeToggle, ContrastToggle } from './index';
import { csrfHeaders } from '@/lib/security/csrfClient';

interface NavbarProps {
  title?: string;
  titleHi?: string;
  showBack?: boolean;
  backHref?: string;
  backLabel?: string;
  backLabelHi?: string;
  showAccessibilityControls?: boolean;
  language?: 'en' | 'hi';
  onLanguageChange?: (lang: 'en' | 'hi') => void;
  className?: string;
}

export function Navbar({
  title = 'Sarthi',
  titleHi,
  showBack = true,
  backHref = '/',
  backLabel = 'Home',
  backLabelHi = 'होम',
  showAccessibilityControls = true,
  language = 'en',
  onLanguageChange = () => {},
  className = '',
}: NavbarProps) {
  const t = (en: string, hi: string) => (language === 'hi' ? hi : en);

  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: csrfHeaders(),
      });
    } catch {
      // Redirect to login regardless so user can always switch accounts
    }
    window.location.href = '/login?switch=1';
  }

  return (
    <header
      className={[
        'sticky top-0 z-40 bg-[var(--color-bg-primary)] border-b border-[var(--color-border-light)] px-4 py-3',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="container mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {showBack && backHref && (
            <Link
              href={backHref}
              className="text-[var(--color-brand-primary)] hover:underline text-sm font-medium flex items-center gap-1"
            >
              <span aria-hidden="true">←</span>
              {t(backLabel, backLabelHi || backLabel)}
            </Link>
          )}
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-[var(--color-text-primary)]">
            <span className="w-8 h-8 rounded-full bg-[var(--color-brand-primary)] flex items-center justify-center text-[var(--color-text-primary-on-brand)] text-lg font-bold">
              S
            </span>
            {t(title, titleHi || title)}
          </Link>
        </div>

        {showAccessibilityControls && (
          <div className="flex items-center gap-3 flex-wrap justify-end">
            <LanguageSwitcher language={language} onChange={onLanguageChange} />
            <TextSizeToggle language={language} />
            <ContrastToggle language={language} />
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg border border-[var(--color-border-light)] text-sm font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] transition-colors"
            >
              {t('Switch / Sign Out', 'खाता बदलें')}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
