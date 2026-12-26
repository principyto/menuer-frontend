import { get, put, post } from '@lib';
import type { ApiEnvelope, Theme, ThemePreset, FontOption } from '@appTypes';

export const getTheme = (token: string) => get<ApiEnvelope<Theme>>('/api/themes/me', token);
export const updateTheme = (token: string, data: Record<string, unknown>) => put<ApiEnvelope<Theme>>('/api/themes/me', data, token);
export const resetTheme = (token: string) => post<ApiEnvelope<Theme>>('/api/themes/me/reset', {}, token);
export const getFonts = (token: string) => get<ApiEnvelope<FontOption[]>>('/api/themes/fonts', token);
export const getPresets = (token: string) => get<ApiEnvelope<ThemePreset[]>>('/api/themes/presets', token);