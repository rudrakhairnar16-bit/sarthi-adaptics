/**
 * ToastProvider — Sarthi
 * Context provider for toast notifications.
 * Manages toast state and renders the Toast UI at the bottom of the provider tree.
 */

'use client';

import { createContext, useContext, useCallback, useMemo, useState, useEffect, type ReactNode } from 'react';
import ToastComponent, { type Toast } from './Toast';

interface ToastContextType {
  toasts: Toast[];
  show: (toast: Omit<Toast, 'id'>) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

interface ToastProviderProps {
  children: ReactNode;
  language: 'en' | 'hi';
}

export function ToastProvider({ children, language }: ToastProviderProps) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const show = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = crypto.randomUUID();
    const newToast: Toast = { ...toast, id, duration: toast.duration ?? 5000 };
    setToasts(prev => [...prev, newToast]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, newToast.duration);
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const value = useMemo(
    () => ({ toasts, show, dismiss }),
    [toasts, show, dismiss]
  );

  // Announce latest toast to screen readers
  useEffect(() => {
    if (toasts.length > 0) {
      const latest = toasts[toasts.length - 1];
      const liveRegion = document.getElementById('live-region');
      if (liveRegion) {
        liveRegion.textContent = `${latest.title}${latest.message ? `. ${latest.message}` : ''}`;
      }
    }
  }, [toasts, language]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastComponent toasts={toasts} onDismiss={dismiss} language={language} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
