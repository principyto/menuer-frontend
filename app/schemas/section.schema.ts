import { z } from 'zod';

export const sectionSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(255, 'Máximo 255 caracteres'),
  description: z.string().max(500, 'Máximo 500 caracteres').optional(),
  position: z.number().int().min(0).optional(),
  isVisible: z.boolean().optional(),
});