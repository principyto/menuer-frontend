import { get, put } from '@lib';
import type { ApiEnvelope, Restaurant, Theme } from '@appTypes';

interface SettingsResponse { restaurant: Restaurant; theme: Theme }

export const getSettings = (token: string) => get<ApiEnvelope<SettingsResponse>>('/api/settings', token);
export const updateGeneralSettings = (token: string, data: Record<string, unknown>) => put<ApiEnvelope<SettingsResponse>>('/api/settings/general', data, token);
export const updateAppearanceSettings = (token: string, data: Record<string, unknown>) => put<ApiEnvelope<SettingsResponse>>('/api/settings/appearance', data, token);