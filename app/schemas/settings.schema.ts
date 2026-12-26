import { z } from 'zod';

const businessHoursEntry = z.object({
  day: z.enum(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']),
  open: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Formato HH:MM requerido'),
  close: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Formato HH:MM requerido'),
});

export const generalSettingsSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(255).optional(),
  slug: z.string().min(3).max(100).regex(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/, 'Solo letras minúsculas, números y guiones').optional(),
  description: z.string().max(1000).optional(),
  phone: z.string().max(50).optional(),
  email: z.string().email('Correo electrónico inválido').max(255).optional().or(z.literal('')),
  website: z.string().url('URL inválida').max(255).optional().or(z.literal('')),
  address: z.string().max(500).optional(),
  timezone: z.string().max(100).optional(),
  logoUrl: z.string().url('URL inválida').max(500).nullable().optional(),
  businessHours: z.array(businessHoursEntry).nullable().optional(),
});