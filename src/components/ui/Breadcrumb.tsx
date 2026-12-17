/**
 * Breadcrumb — Sarthi UI Component
 * Consistent breadcrumb navigation with ARIA labels.
 */

'use client';

import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  labelHi?: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  language?: 'en' | 'hi';
  className?: string;
}

export function Breadcrumb({
  items,
  language = 'en',
  className = '',
}: BreadcrumbProps) {
  const t = (en: string, hi: string) => (language === 'hi' ? hi : en);

  return (
    <nav
      className={['flex items-center gap-2 text-sm mb-4', className].filter(Boolean).join(' ')}
      aria-label={t('Breadcrumb', 'ब्रेडक्रंब')}
    >
      <ol className="flex items-center gap-2" role="list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1" role="listitem">
              {isLast ? (
                <span
                  className="text-[var(--color-text-muted)] font-medium"
                  aria-current="page"
                >
                  {t(item.label, item.labelHi || item.label)}
                </span>
              ) : (
                <>
                  <Link
                    href={item.href}
                    className="text-[var(--color-brand-primary)] hover:underline font-medium"
                  >
                    {t(item.label, item.labelHi || item.label)}
                  </Link>
                  <span
                    className="text-[var(--color-text-muted)]"
                    aria-hidden="true"
                  >
                    ›
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
