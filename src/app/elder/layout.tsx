/**
 * Elder Layout — Sarthi
 * Providers for text size, contrast, language, and SOS button
 */

'use client';

import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { SOSButton, Navbar } from '@/components/ui';
import { getMessage } from '@/lib/messages';

type Language = 'en' | 'hi';
type TextSize = 'small' | 'medium' | 'large';

interface ElderContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
}

const ElderContext = createContext<ElderContextType | null>(null);

export function useElderContext() {
  const context = useContext(ElderContext);
  if (!context) {
    throw new Error('useElderContext must be used within ElderProvider');
  }
  return context;
}

interface ElderProviderProps {
  children: ReactNode;
}

export function ElderProvider({ children }: ElderProviderProps) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('sarthi_language') as Language | null) || 'en';
    }
    return 'en';
  });
  const [textSize, setTextSize] = useState<TextSize>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('sarthi_text_size') as TextSize | null) || 'medium';
    }
    return 'medium';
  });
  const [highContrast, setHighContrast] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sarthi_high_contrast') === 'true';
    }
    return false;
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // Apply text size to document
  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.remove('text-sm', 'text-base', 'text-lg', 'text-xl');
    document.documentElement.classList.add(`text-${textSize}`);
    try {
      localStorage.setItem('sarthi_text_size', textSize);
    } catch {}
  }, [textSize, mounted]);

  // Apply high contrast
  useEffect(() => {
    if (!mounted) return;
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
    try {
      localStorage.setItem('sarthi_high_contrast', String(highContrast));
    } catch {}
  }, [highContrast, mounted]);

  // Apply language (for moment)
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem('sarthi_language', language);
    } catch {}
  }, [language, mounted]);

  if (!mounted) {
    return (
      <ElderContext.Provider value={{ language: 'en', setLanguage: () => {}, textSize: 'medium', setTextSize: () => {}, highContrast: false, setHighContrast: () => {} }}>
        {children}
        <SOSButton language="en" />
      </ElderContext.Provider>
    );
  }

  return (
    <ElderContext.Provider value={{ language, setLanguage, textSize, setTextSize, highContrast, setHighContrast }}>
      {children}
      <SOSButton language={language} />
    </ElderContext.Provider>
  );
}

export default function ElderLayout({ children }: { children: React.ReactNode }) {
  return (
    <ElderProvider>
      <ElderLayoutContent>{children}</ElderLayoutContent>
    </ElderProvider>
  );
}

function ElderLayoutContent({ children }: { children: React.ReactNode }) {
  const { language, setLanguage, textSize, setTextSize, highContrast, setHighContrast } = useElderContext();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        title="Sarthi"
        titleHi="साथी"
        language={language}
        onLanguageChange={setLanguage}
      />

      {/* Main Content */}
      <main id="main-content" className="flex-1 p-4 pb-28">
        {children}
      </main>
      <SOSButton language={language} />
    </div>
  );
}