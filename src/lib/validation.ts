/**
 * Shared Form Validation Schemas — Sarthi
 * Zod schemas for all client-facing forms. Mirror the API request types
 * in src/types/index.ts so client and server validation stay in sync.
 */

import { z } from 'zod';

export const LoginSchema = z.object({
  userId: z.string().min(1, 'User ID is required'),
  role: z.enum(['elder', 'caregiver', 'doctor']),
});

export const SkipDoseSchema = z.object({
  doseEventId: z.string().min(1),
  elderId: z.string().min(1),
  text: z.string().min(1, 'Please tell us why the dose was skipped').max(500),
  language: z.enum(['en', 'hi']),
});

export const DoctorNoteSchema = z.object({
  elderId: z.string().min(1),
  text: z.string().min(1, 'Please paste or dictate the doctor\'s note').max(5000),
  language: z.enum(['en', 'hi']),
});

export const FastingPlanSchema = z.object({
  elderId: z.string().min(1),
  occasion: z.enum([
    'ekadashi',
    'navratri',
    'roza',
    'paryushan',
    'karva_chauth',
    'custom',
  ]),
  date: z.string().min(1, 'Please select a date'),
  language: z.enum(['en', 'hi']),
});

export const ConfirmMedicineSchema = z.object({
  medicineId: z.string().min(1),
  elderId: z.string().min(1),
  confirmedBy: z.string().min(1),
});

export const ConfirmFastingPlanSchema = z.object({
  planId: z.string().min(1),
  elderId: z.string().min(1),
  confirmedBy: z.string().min(1),
});

export const ResolveAlertSchema = z.object({
  alertId: z.string().min(1),
  caregiverId: z.string().min(1),
  action: z.enum([
    'contacted_elder',
    'contacted_doctor',
    'adjusted_schedule',
    'refilled_medicine',
    'dose_skipped_ok',
    'other',
  ]),
  notes: z.string().min(1, 'Please add resolution notes'),
  status: z.enum(['open', 'in_progress', 'resolved', 'escalated']),
  followUpAt: z.string().optional(),
});

export type LoginForm = z.infer<typeof LoginSchema>;
export type SkipDoseForm = z.infer<typeof SkipDoseSchema>;
export type DoctorNoteForm = z.infer<typeof DoctorNoteSchema>;
export type FastingPlanForm = z.infer<typeof FastingPlanSchema>;
export type ConfirmMedicineForm = z.infer<typeof ConfirmMedicineSchema>;
export type ConfirmFastingPlanForm = z.infer<typeof ConfirmFastingPlanSchema>;
export type ResolveAlertForm = z.infer<typeof ResolveAlertSchema>;
