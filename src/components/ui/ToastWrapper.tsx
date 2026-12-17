/**
 * ToastWrapper — Sarthi
 * Client component boundary that provides Toast context and renders toasts.
 * Reads language from localStorage for bilingual toast text.
 */

'use client';

import { useEffect, useState } from 'react';
import { ToastProvider } from './ToastProvider';

export default function ToastWrapper({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<'en' | 'hi'>('en');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const timer = setTimeout(() => {
        const stored = localStorage.getItem('sarthi_language');
        setLanguage((stored === 'hi' ? 'hi' : 'en') as 'en' | 'hi');
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  return <ToastProvider language={language}>{children}</ToastProvider>;
}
