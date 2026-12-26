import { z } from 'zod';

export const tableSchema = z.object({
  tableNumber: z.string().min(1, 'El número de mesa es requerido').max(10, 'Máximo 10 caracteres'),
  capacity: z.number().int().min(1, 'Mínimo 1 persona').max(50, 'Máximo 50 personas').optional(),
});

export const sessionSchema = z.object({
  customerName: z.string().max(255, 'Máximo 255 caracteres').optional(),
  expiresInHours: z.number().min(0.5, 'Mínimo 30 minutos').max(24, 'Máximo 24 horas').optional(),
});