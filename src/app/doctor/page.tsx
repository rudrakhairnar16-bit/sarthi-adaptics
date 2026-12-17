/**
 * Doctor Portal — Sarthi
 * View patient adherence, draft medicines, visit notes.
 * Doctor can confirm draft medicines and fasting plans.
 * All AI outputs are draft — doctor confirms before anything goes live.
 */

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BigButton, Navbar } from '@/components/ui';
import { csrfHeaders } from '@/lib/security/csrfClient';

interface Medicine {
  id: string;
  elderId: string;
  name: string;
  status: 'active' | 'draft';
}

interface VisitNote {
  id: string;
  elderId: string;
  rawText: string;
  simpleLines: string[];
  draftMedicines: Medicine[];
  overlaps: Array<{ ingredient: string; medicines: string[]; severity: string; description: string }>;
  source: string;
  createdAt: string;
}

interface Person {
  id: string;
  role: string;
  name: string;
  language: string;
  elderId?: string;
}

export default function DoctorPortal() {
  const [elders, setElders] = useState<Array<{ id: string; name: string }>>([]);
  const [selectedElderId, setSelectedElderId] = useState<string>('');
  const [visitNotes, setVisitNotes] = useState<VisitNote[]>([]);
  const [draftMedicines, setDraftMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/elders');
        if (res.ok) {
          const data = await res.json();
          const doctorElders = (data.elders || []).filter((e: { role: string; id: string; name: string }) => e.role === 'elder');
          setElders(doctorElders);
          if (doctorElders.length > 0) {
            setSelectedElderId(doctorElders[0].id);
          }
        }
      } catch {
        setElders([
          { id: 'elder1', name: 'Kamla Ben' },
          { id: 'elder2', name: 'Suresh Kumar' },
        ]);
        setSelectedElderId('elder1');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (!selectedElderId) return;
    async function fetchElderData() {
      try {
        const [notesRes, medsRes] = await Promise.all([
          fetch(`/api/elder/${selectedElderId}/doctor-notes`),
          fetch(`/api/elder/${selectedElderId}/medicines?status=draft`),
        ]);
        if (notesRes.ok) {
          const notesData = await notesRes.json();
          setVisitNotes(notesData.visitNotes || []);
        }
        if (medsRes.ok) {
          const medsData = await medsRes.json();
          setDraftMedicines(medsData.medicines || []);
        }
      } catch {
        // Silent fallback
      }
    }
    fetchElderData();
  }, [selectedElderId]);

  const handleConfirmMedicine = async (medicineId: string) => {
    try {
      const res = await fetch('/api/medicine/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...csrfHeaders() },
        body: JSON.stringify({ medicineId, elderId: selectedElderId, confirmedBy: 'doctor1' }),
      });
      if (res.ok) {
        setDraftMedicines(prev => prev.filter(m => m.id !== medicineId));
      }
    } catch {
      // Silent
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <header className="flex items-center justify-between">
          <div><BigButton size="default" variant="primary" disabled /></div>
          <BigButton size="default" variant="secondary" disabled />
        </header>
        <div className="card p-6">
          <div className="grid grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-[var(--color-bg-secondary)] rounded-xl p-4">
                <div className="h-4 w-24 bg-[var(--color-border)] rounded" />
                <div className="h-24 w-full bg-[var(--color-border)] rounded mt-2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Navbar
        title="Doctor Portal"
        showBack={true}
        backHref="/"
        backLabel="Home"
        backLabelHi="होम"
        language="en"
      />

      {elders.length > 1 && (
        <select
          value={selectedElderId}
          onChange={e => setSelectedElderId(e.target.value)}
          className="p-3 text-lg border border-[var(--color-border-light)] rounded-xl bg-[var(--color-bg-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]"
        >
          {elders.map(elder => (
            <option key={elder.id} value={elder.id}>{elder.name}</option>
          ))}
        </select>
      )}

      {/* Visit Notes */}
      <section className="card p-6" aria-labelledby="visit-notes-heading">
        <h2 id="visit-notes-heading" className="text-xl font-bold mb-4 text-[var(--color-text-primary)]">
          📋 Visit Notes
        </h2>
        {visitNotes.length === 0 ? (
          <p className="text-center text-[var(--color-text-secondary)] py-4">
            No visit notes for this patient yet.
          </p>
        ) : (
          <div className="space-y-3">
            {visitNotes.map(note => (
              <article key={note.id} className="p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                <p className="text-sm text-[var(--color-text-muted)] mb-2">
                  {new Date(note.createdAt).toLocaleDateString()} • Source: {note.source}
                </p>
                <p className="text-[var(--color-text-primary)] mb-3">
                  {note.rawText.slice(0, 200)}{note.rawText.length > 200 ? '…' : ''}
                </p>
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-[var(--color-text-secondary)]">Simplified for patient:</h4>
                  {note.simpleLines.map((line, i) => (
                    <p key={i} className="text-sm text-[var(--color-text-primary)]">
                      {i + 1}. {line}
                    </p>
                  ))}
                </div>
                {note.draftMedicines.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[var(--color-border)]">
                    <h4 className="text-sm font-medium text-orange-700 mb-2">
                      ⚠️ Draft Medicines (need confirmation)
                    </h4>
                    {note.draftMedicines.map(med => (
                      <div key={med.id} className="flex items-center justify-between p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                        <span className="text-sm text-[var(--color-text-primary)]">{med.name}</span>
                        <BigButton
                          size="default"
                          variant="primary"
                          onClick={() => handleConfirmMedicine(med.id)}
                          className="min-w-[100px]"
                        >
                          Confirm
                        </BigButton>
                      </div>
                    ))}
                  </div>
                )}
                {note.overlaps.length > 0 && (
                  <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 rounded-lg">
                    <h4 className="text-sm font-medium text-red-700 mb-1">⚠️ Overlap Warnings</h4>
                    {note.overlaps.map((o, i) => (
                      <p key={i} className="text-xs text-red-600 dark:text-red-400">
                        {o.ingredient}: {o.description}
                      </p>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Pending Draft Medicines */}
      {draftMedicines.length > 0 && (
        <section className="card p-6" aria-labelledby="draft-medicines-heading">
          <h2 id="draft-medicines-heading" className="text-xl font-bold mb-4 text-[var(--color-text-primary)]">
            💊 Draft Medicines Awaiting Confirmation
          </h2>
          <div className="space-y-3">
            {draftMedicines.map(med => (
              <div key={med.id} className="flex items-center justify-between p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 rounded-xl">
                <span className="text-[var(--color-text-primary)]">{med.name}</span>
                <BigButton
                  size="default"
                  variant="primary"
                  onClick={() => handleConfirmMedicine(med.id)}
                  className="min-w-[100px]"
                >
                  Confirm
                </BigButton>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="text-center py-8">
        <Link href="/api/auth/logout" className="text-[var(--color-text-muted)] hover:text-[var(--color-brand-primary)]">
          Sign Out
        </Link>
      </div>
    </div>
  );
}
