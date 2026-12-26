import { z } from 'zod';

const VALID_TAGS = ['vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'contains-nuts', 'spicy', 'halal', 'kosher'] as const;

export const itemSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(255, 'Máximo 255 caracteres'),
  description: z.string().max(500, 'Máximo 500 caracteres').optional(),
  price: z.number().min(0, 'El precio debe ser positivo').multipleOf(0.01, 'Máximo 2 decimales'),
  imageUrl: z.string().url('URL inválida').max(500).optional().or(z.literal('')),
  position: z.number().int().min(0).optional(),
  isAvailable: z.boolean().optional(),
  tags: z.array(z.enum(VALID_TAGS)).optional(),
});