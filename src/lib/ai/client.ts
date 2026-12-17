/**
 * AI Client — Sarthi
 * Server-only. Supports local Ollama (default) and Gemini, with strict Zod validation and offline fallbacks.
 */

import { GoogleGenAI } from '@google/genai';
import type { Language, AISource, DrugClass, MedicineStatus } from '@/types';
import type { DecisionContext } from '@/lib/barrier/types';
import {
  BarrierClassificationSchema,
  DoctorNoteSchema,
  FastingPlanSchema,
  validateBarrierClassification,
  validateDoctorNote,
  validateFastingPlan,
  BARRIER_CLASSIFICATION_INSTRUCTIONS,
  DOCTOR_NOTE_INSTRUCTIONS,
  FASTING_PLAN_INSTRUCTIONS,
} from './schemas';
import type { DraftMedicine } from './schemas';
import {
  classifyBarrierFallbackWrapper,
  buildDoctorNoteFallback,
  buildFastingPlanFallback,
  getEmergencyFallback,
  getRateLimitFallback,
  getGenericAIFallback,
} from './fallbacks';
import { aiRateLimiterCheck } from '@/lib/security/rateLimit';
import { translateAIResponse, translate, translationService } from '@/lib/translation';

// Helper: batch translate with concurrency control
async function translateBatch(texts: string[], targetLang: Language): Promise<string[]> {
  if (targetLang === 'en') return texts;
  return translationService.translateBatch(texts, targetLang);
}

// ============================================================================
// Configuration
// ============================================================================

const AI_PROVIDER = process.env.AI_PROVIDER || 'ollama';
const OLLAMA_BASE_URL = (process.env.OLLAMA_BASE_URL || 'http://127.0.0.1:11434').replace(/\/$/, '');
const OLLAMA_MODEL = process.env.OLLAMA_MODEL;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

let cachedOllamaModel: string | null = null;
let cachedOllamaCheckedAt = 0;

function getGeminiClient(): GoogleGenAI | null {
  if (!GEMINI_API_KEY) return null;
  return new GoogleGenAI({ apiKey: GEMINI_API_KEY, apiVersion: 'v1beta' });
}

async function resolveOllamaModel(): Promise<string | null> {
  if (OLLAMA_MODEL) return OLLAMA_MODEL;
  const now = Date.now();
  if (cachedOllamaModel && now - cachedOllamaCheckedAt < 30_000) {
    return cachedOllamaModel;
  }
  try {
    const res = await fetch(`${OLLAMA_BASE_URL}/api/tags`, {
      signal: AbortSignal.timeout(2000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { models?: Array<{ name?: string }> };
    const firstModel = data.models?.[0]?.name || null;
    cachedOllamaModel = firstModel;
    cachedOllamaCheckedAt = now;
    return firstModel;
  } catch {
    return null;
  }
}

async function enforceAiRateLimit(ip: string | undefined, language: Language): Promise<void> {
  if (!ip) return;
  const { allowed, retryAfter } = await aiRateLimiterCheck(ip);
  if (!allowed) {
    const fallback = getRateLimitFallback(language);
    throw new Error(`RATE_LIMITED|${retryAfter}|${fallback.message}`);
  }
}

async function generateWithOllama(prompt: string, temperature: number): Promise<unknown | null> {
  const model = await resolveOllamaModel();
  if (!model) return null;

  const res = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
      format: 'json',
      stream: false,
      options: { temperature },
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    throw new Error(`Ollama returned ${res.status}`);
  }

  const data = (await res.json()) as { message?: { content?: string }; response?: string };
  const raw = data.message?.content ?? data.response ?? '{}';
  return JSON.parse(raw);
}

async function requestStructuredJson(
  prompt: string,
  geminiSchema: unknown,
  temperature: number
): Promise<{ parsed: unknown; source: 'ollama' | 'gemini' } | null> {
  const preferOllama = AI_PROVIDER === 'ollama' || (AI_PROVIDER === 'auto' && !GEMINI_API_KEY);

  if (preferOllama) {
    const parsed = await generateWithOllama(prompt, temperature);
    if (parsed !== null) {
      return { parsed, source: 'ollama' };
    }
    if (AI_PROVIDER === 'ollama') {
      return null;
    }
  }

  const gemini = getGeminiClient();
  if (!gemini) return null;

  const response = await gemini.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: geminiSchema as never,
      temperature,
    },
  });

  return { parsed: JSON.parse(response.text || '{}'), source: 'gemini' };
}

// ============================================================================
// Barrier Classification
// ============================================================================

export interface ClassifyBarrierInput {
  text: string;
  language: Language;
  context?: DecisionContext;
}

export async function classifyBarrier(
  input: ClassifyBarrierInput,
  ip?: string
): Promise<{
  category: string;
  confidence: number;
  redFlag: boolean;
  source: AISource;
  reasoning?: string;
}> {
  await enforceAiRateLimit(ip, input.language);

  try {
    const prompt = `${BARRIER_CLASSIFICATION_INSTRUCTIONS}

Patient text: "${input.text}"
Language: ${input.language}
Dose time: ${input.context?.doseTime || 'unknown'}
Previous skips (7 days): ${input.context?.previousSkips || 0}
Recent barriers: ${input.context?.barrierHistory?.join(', ') || 'none'}

Output JSON only.`;

    const result = await requestStructuredJson(prompt, BarrierClassificationSchema, 0.1);
    if (result) {
      const validation = validateBarrierClassification(result.parsed);
      if (validation.success) {
        return { ...validation.data, source: result.source };
      }
      console.warn('[AI] Barrier classification validation failed:', validation.error);
    }
  } catch (error) {
    console.error('[AI] Barrier classification error:', error);
  }

  const fallback = classifyBarrierFallbackWrapper(input.text, input.language, input.context);
  return { ...fallback, source: 'fallback' };
}

// ============================================================================
// Doctor Note Processing
// ============================================================================

export interface ProcessDoctorNoteInput {
  elderId: string;
  text: string;
  language: Language;
  existingMedicines: Array<{
    name: string;
    activeIngredient: string;
    drugClass: DrugClass;
    doseText: string;
    times: string[];
    withFood: boolean;
    status: MedicineStatus;
    prescribedBy: string;
  }>;
}

export async function processDoctorNote(
  input: ProcessDoctorNoteInput,
  ip?: string
): Promise<{
  simpleLines: string[];
  draftMedicines: DraftMedicine[];
  source: AISource;
}> {
  await enforceAiRateLimit(ip, input.language);

  try {
    const medicinesContext = input.existingMedicines.length > 0
      ? `\nExisting medicines: ${JSON.stringify(input.existingMedicines.map(m => ({
          name: m.name,
          activeIngredient: m.activeIngredient,
          drugClass: m.drugClass,
          doseText: m.doseText,
          times: m.times,
          withFood: m.withFood,
          status: m.status,
          prescribedBy: m.prescribedBy,
        })))}`
      : '';

    const prompt = `${DOCTOR_NOTE_INSTRUCTIONS}

Doctor text: "${input.text}"
Language: ${input.language}
${medicinesContext}

Output JSON only.`;

    const result = await requestStructuredJson(prompt, DoctorNoteSchema, 0.1);
    if (result) {
      const validation = validateDoctorNote(result.parsed);
      if (validation.success) {
        let simpleLines = validation.data.simpleLines;
        let draftMedicines = validation.data.draftMedicines;

        if (input.language === 'hi') {
          simpleLines = await translateBatch(simpleLines, 'hi');
          draftMedicines = await Promise.all(draftMedicines.map(async (med) => ({
            ...med,
            name: await translate(med.name, 'hi'),
            activeIngredient: await translate(med.activeIngredient, 'hi'),
            doseText: await translate(med.doseText, 'hi'),
            prescribedBy: await translate(med.prescribedBy, 'hi'),
          })));
        }

        return {
          simpleLines,
          draftMedicines,
          source: result.source,
        };
      }
      console.warn('[AI] Doctor note validation failed:', validation.error);
    }
  } catch (error) {
    console.error('[AI] Doctor note error:', error);
  }

  const fallback = buildDoctorNoteFallback({
    elderId: input.elderId,
    rawText: input.text,
    language: input.language,
    existingMedicines: input.existingMedicines.map(m => ({
      name: m.name,
      activeIngredient: m.activeIngredient,
      drugClass: m.drugClass,
      doseText: m.doseText,
      times: m.times,
      withFood: m.withFood,
      status: m.status,
      prescribedBy: m.prescribedBy,
    })),
  });
  return {
    simpleLines: fallback.simpleLines,
    draftMedicines: fallback.draftMedicines,
    source: 'fallback',
  };
}

// ============================================================================
// Fasting Plan Enhancement
// ============================================================================

export interface EnhanceFastingPlanInput {
  elderId: string;
  occasion: string;
  date: string;
  medicines: Array<{
    id: string;
    name: string;
    drugClass: string;
    guidance: 'with_food' | 'empty_stomach_ok' | 'ask_doctor';
    reason: string;
    askDoctor: string;
  }>;
  language: Language;
}

export async function enhanceFastingPlan(
  input: EnhanceFastingPlanInput,
  ip?: string
): Promise<{
  entries: Array<{
    medicineId: string;
    guidance: 'with_food' | 'empty_stomach_ok' | 'ask_doctor';
    reason: string;
    askDoctor: string;
  }>;
  source: AISource;
}> {
  await enforceAiRateLimit(ip, input.language);

  try {
    const prompt = `${FASTING_PLAN_INSTRUCTIONS}

Occasion: ${input.occasion}
Date: ${input.date}
Language: ${input.language}
Medicines with deterministic guidance:
${JSON.stringify(input.medicines, null, 2)}

Output JSON only.`;

    const result = await requestStructuredJson(prompt, FastingPlanSchema, 0.2);
    if (result) {
      const validation = validateFastingPlan(result.parsed);
      if (validation.success) {
        let entries = validation.data.entries;
        if (input.language === 'hi') {
          entries = await Promise.all(entries.map(async (entry) => ({
            ...entry,
            reason: await translate(entry.reason, 'hi'),
            askDoctor: await translate(entry.askDoctor, 'hi'),
          })));
        }
        return { entries, source: result.source };
      }
      console.warn('[AI] Fasting plan validation failed:', validation.error);
    }
  } catch (error) {
    console.error('[AI] Fasting plan error:', error);
  }

  const fallback = buildFastingPlanFallback(
    input.elderId,
    input.occasion,
    input.date,
    input.medicines,
    input.language
  );
  return { entries: fallback.entries, source: 'fallback' };
}

// ============================================================================
// Emergency Response (No AI - deterministic)
// ============================================================================

export function getEmergencyResponse(language: Language) {
  return getEmergencyFallback(language);
}

// ============================================================================
// Generic AI Error Helper
// ============================================================================

export function getAIErrorMessage(language: Language): string {
  return getGenericAIFallback(language);
}