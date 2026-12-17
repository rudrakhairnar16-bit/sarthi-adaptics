/**
 * Caregiver Layout — Sarthi
 * Simpler layout for caregiver dashboard
 */

'use client';

import { ReactNode } from 'react';
import { Navbar } from '@/components/ui';

interface CaregiverLayoutProps {
  children: ReactNode;
}

export default function CaregiverLayout({ children }: CaregiverLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <Navbar
        title="Sarthi — Caregiver Dashboard"
        backHref="/elder"
        backLabel="Elder View"
        backLabelHi="एल्डर व्यू"
        language="en"
      />

      <main className="container mx-auto p-4 pb-8 max-w-4xl">
        {children}
      </main>
    </div>
  );
}