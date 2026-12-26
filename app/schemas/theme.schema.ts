import { z } from 'zod';

const hexColor = z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Color hexadecimal inválido');

export const themeSchema = z.object({
  primaryColor: hexColor.optional(),
  secondaryColor: hexColor.optional(),
  accentColor: hexColor.optional(),
  backgroundColor: hexColor.optional(),
  textColor: hexColor.optional(),
  fontFamily: z.enum(['Inter', 'Playfair Display', 'Roboto', 'Lato', 'Merriweather', 'Open Sans', 'Montserrat', 'Oswald']).optional(),
  borderRadius: z.enum(['none', 'small', 'medium', 'large']).optional(),
  layoutStyle: z.enum(['modern', 'classic', 'minimal', 'photo', 'compact']).optional(),
});