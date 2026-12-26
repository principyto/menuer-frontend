import { z } from 'zod';

export const orderItemSchema = z.object({
  menuItemId: z.string().uuid('ID de artículo inválido'),
  quantity: z.number().int().min(1, 'Mínimo 1').max(20, 'Máximo 20'),
  specialInstructions: z.string().max(500, 'Máximo 500 caracteres').optional(),
});

export const orderSchema = z.object({
  sessionToken: z.string().min(1, 'Token de sesión requerido'),
  items: z.array(orderItemSchema).min(1, 'Agrega al menos un artículo').max(50, 'Máximo 50 artículos'),
  notes: z.string().max(500, 'Máximo 500 caracteres').optional(),
});

export const confirmOrderSchema = z.object({
  estimatedPrepTime: z.number().min(1, 'Mínimo 1 minuto').optional(),
  expectedUpdatedAt: z.string().optional(),
});

export const rejectOrderSchema = z.object({
  reason: z.string().min(1, 'La razón es requerida'),
  expectedUpdatedAt: z.string().optional(),
});