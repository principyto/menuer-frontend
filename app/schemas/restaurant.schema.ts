import { z } from 'zod';

const RESERVED_SLUGS = ['admin', 'api', 'www', 'app', 'menu', 'public'];

export const restaurantSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(255, 'Máximo 255 caracteres'),
  slug: z.string().min(3, 'Mínimo 3 caracteres').max(100, 'Máximo 100 caracteres').regex(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/, 'Solo letras minúsculas, números y guiones').refine(v => !RESERVED_SLUGS.includes(v), 'Este slug está reservado'),
  description: z.string().max(1000, 'Máximo 1000 caracteres').optional(),
  phone: z.string().max(50, 'Máximo 50 caracteres').optional(),
  email: z.string().email('Correo electrónico inválido').max(255).optional().or(z.literal('')),
  website: z.string().url('URL inválida').max(255).optional().or(z.literal('')),
  address: z.string().max(500, 'Máximo 500 caracteres').optional(),
  timezone: z.string().max(100).optional(),
});