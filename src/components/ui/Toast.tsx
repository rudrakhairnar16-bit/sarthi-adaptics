/**
 * Toast — Sarthi
 * Accessible toast notification with ARIA live region.
 * 64px touch target, WCAG AAA contrast, bilingual support.
 */

'use client';

import { useEffect } from 'react';

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

interface ToastProps {
  toasts: Toast[];
  onDismiss: (id: string) => void;
  language: 'en' | 'hi';
}

const TYPE_COLORS: Record<string, string> = {
  success: 'bg-[var(--color-bg-success)] text-[var(--color-text-on-success)]',
  error: 'bg-[var(--color-bg-error)] text-[var(--color-text-on-error)]',
  warning: 'bg-[var(--color-bg-warning)] text-[var(--color-text-on-warning)]',
  info: 'bg-[var(--color-bg-info)] text-[var(--color-text-on-info)]',
};

export default function Toast({
  toasts,
  onDismiss,
  language,
}: ToastProps) {
  useEffect(() => {
    if (toasts.length > 0) {
      const latest = toasts[toasts.length - 1];
      const liveRegion = document.getElementById('live-region');
      if (liveRegion) {
        liveRegion.textContent = `${latest.title}${latest.message ? `. ${latest.message}` : ''}`;
      }
    }
  }, [toasts, language]);

  if (toasts.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Notifications"
      className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none"
    >
      {toasts.map(toast => {
        const dismissId = `toast-dismiss-${toast.id}`;
        return (
          <div
            key={toast.id}
            id={dismissId}
            className={`${TYPE_COLORS[toast.type]} p-4 rounded-xl shadow-lg min-h-[64px] flex items-start gap-3 pointer-events-auto w-[360px] border border-[var(--color-border-light)]`}
            role="alert"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="flex-shrink-0 mt-0.5">
              {toast.type === 'success' ? '✅' : toast.type === 'error' ? '🚨' : toast.type === 'warning' ? '⚠️' : 'ℹ️'}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm leading-tight">{toast.title}</h3>
              {toast.message && (
                <p className="text-xs opacity-90 mt-1 leading-tight">{toast.message}</p>
              )}
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="flex-shrink-0 p-1 hover:opacity-70 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)] rounded"
              aria-label={language === 'hi' ? 'बंद करें' : 'Dismiss'}
            >
              <span className="text-xs font-bold">✕</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
