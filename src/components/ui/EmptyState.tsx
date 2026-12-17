/**
 * EmptyState — Sarthi UI Component
 * Bilingual empty state with optional illustration text, heading, and primary action.
 * Used when a list, dashboard section, or page has no data to show.
 */

'use client';

import { BigButton } from './BigButton';

export interface EmptyStateProps {
  title?: string;
  titleHi?: string;
  description?: string;
  descriptionHi?: string;
  illustration?: string; // emoji or simple text label
  action?: { label: string; labelHi: string; onClick: () => void };
  className?: string;
  language?: 'en' | 'hi';
}

export function EmptyState({
  title,
  titleHi,
  description,
  descriptionHi,
  illustration,
  action,
  className = '',
  language = 'en',
}: EmptyStateProps) {
  const t = (en: string, hi: string) => (language === 'hi' ? hi : en);

  return (
    <section
      className={['card p-12 text-center', className].filter(Boolean).join(' ')}
      aria-label={t(title || '', titleHi || '')}
    >
      {illustration && (
        <div
          className="text-6xl mb-6 mx-auto"
          aria-hidden="true"
        >
          {illustration}
        </div>
      )}

      {title && (
        <h2
          className="text-xl font-bold text-[var(--color-text-primary)] mb-3"
        >
          {t(title, titleHi || title)}
        </h2>
      )}

      {description && (
        <p className="text-[var(--color-text-secondary)] mb-8 max-w-sm mx-auto">
          {t(description, descriptionHi || description)}
        </p>
      )}

      {action && (
        <BigButton
          size="default"
          variant="primary"
          fullWidth
          onClick={action.onClick}
        >
          {t(action.label, action.labelHi || action.label)}
        </BigButton>
      )}
    </section>
  );
}
