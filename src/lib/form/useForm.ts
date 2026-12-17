/**
 * useForm — Sarthi form hook
 * Lightweight client-side form state + Zod validation.
 * Returns field values, errors, touched flags, and handlers.
 */

import { useCallback, useState, useMemo } from 'react';
import { ZodTypeAny, ZodObject } from 'zod';

interface UseFormOptions<T extends Record<string, unknown>> {
  schema: ZodTypeAny & { shape: Record<string, ZodTypeAny> };
  defaultValues: T;
  onSubmit: (values: T) => void | Promise<void>;
}

interface UseFormReturn<T extends Record<string, unknown>> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isValid: boolean;
  setValue: (key: keyof T, value: unknown) => void;
  setTouched: (key: keyof T) => void;
  reset: () => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  validateField: (key: keyof T, value: unknown) => string | undefined;
}

export function useForm<T extends Record<string, unknown>>({
  schema,
  defaultValues,
  onSubmit,
}: UseFormOptions<T>): UseFormReturn<T> {
  const [values, setValues] = useState<T>(defaultValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouchedState] = useState<Partial<Record<keyof T, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = useCallback(
    (key: keyof T, value: unknown): string | undefined => {
      const fieldSchema = (schema.shape as Record<string, ZodTypeAny>)[String(key)];
      const result = fieldSchema?.safeParse(value);
      return result ? (result.success ? undefined : result.error.issues[0]?.message) : undefined;
    },
    [schema]
  );

  const isValid = useMemo(() => Object.keys(errors).length === 0, [errors]);

  const setValue = useCallback(
    (key: keyof T, value: unknown) => {
      setValues(prev => ({ ...prev, [key]: value } as T));
      const error = validateField(key, value);
      setErrors(prev => ({ ...prev, [key]: error }));
    },
    [validateField]
  );

  const setTouched = useCallback((key: keyof T) => {
    setTouchedState(prev => ({ ...prev, [key]: true }));
  }, []);

  const reset = useCallback(() => {
    setValues(defaultValues);
    setErrors({});
    setTouchedState({});
  }, [defaultValues]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const result = schema.safeParse(values);
      if (!result.success) {
        const fieldErrors: Partial<Record<keyof T, string>> = {};
        for (const issue of result.error.issues) {
          const path = issue.path[0] as keyof T;
          fieldErrors[path] = issue.message;
        }
        setErrors(fieldErrors);
        setTouchedState({});
        return;
      }
      setIsSubmitting(true);
      try {
        await onSubmit(result.data as T);
      } finally {
        setIsSubmitting(false);
      }
    },
    [schema, values, onSubmit]
  );

  return {
    values,
    errors,
    touched,
    isValid,
    setValue,
    setTouched,
    reset,
    handleSubmit,
    validateField,
  };
}
