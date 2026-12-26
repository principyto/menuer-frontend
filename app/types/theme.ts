export type FontFamily = 'Inter'|'Playfair Display'|'Roboto'|'Lato'|'Merriweather'|'Open Sans'|'Montserrat'|'Oswald'
export type BorderRadius = 'none'|'small'|'medium'|'large'
export type LayoutStyle = 'modern'|'classic'|'minimal'|'photo'|'compact'
export interface Theme { id: string; restaurantId: string; primaryColor: string; secondaryColor: string; accentColor: string; backgroundColor: string; textColor: string; fontFamily: FontFamily; borderRadius: BorderRadius; layoutStyle: LayoutStyle; showPrices: boolean; language: string; createdAt: string; updatedAt: string|null }
export interface ThemePreset { name: string; primaryColor: string; secondaryColor: string; accentColor: string; backgroundColor: string; textColor: string; fontFamily: FontFamily; borderRadius: BorderRadius; layoutStyle: LayoutStyle }
export interface FontOption { name: string; category: string }