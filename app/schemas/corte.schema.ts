import { z } from 'zod';

const coerceNum = z.preprocess(
  (v) => (v === "" ? undefined : v),
  z.coerce.number(),
);

export const corteSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato YYYY-MM-DD requerido'),
  shift: z.string().max(20, 'Máximo 20 caracteres').optional(),
  actualCash: coerceNum.pipe(z.number().min(0, 'El monto debe ser positivo')),
  tips: coerceNum.pipe(z.number().min(0, 'Las propinas deben ser positivas')),
  notes: z.string().max(1000, 'Máximo 1000 caracteres').optional(),
});

export const updateCorteSchema = z.object({
  actualCash: coerceNum.pipe(z.number().min(0, 'El monto debe ser positivo')).optional(),
  tips: coerceNum.pipe(z.number().min(0, 'Las propinas deben ser positivas')).optional(),
  notes: z.string().max(1000, 'Máximo 1000 caracteres').optional(),
  expectedUpdatedAt: z.string().min(1, 'Requerido para control de concurrencia'),
});
