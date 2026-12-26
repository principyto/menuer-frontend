import { post, put, del } from '@lib';
import type { ApiEnvelope, MenuSection } from '@appTypes';

export const createSection = (token: string, menuId: string, data: Record<string, unknown>) => post<ApiEnvelope<MenuSection>>(`/api/menus/${menuId}/sections`, data, token);
export const updateSection = (token: string, id: string, data: Record<string, unknown>) => put<ApiEnvelope<MenuSection>>(`/api/sections/${id}`, data, token);
export const deleteSection = (token: string, id: string) => del<ApiEnvelope<{ message: string }>>(`/api/sections/${id}`, token);
export const reorderSections = (token: string, menuId: string, order: string[]) => put<ApiEnvelope<{ message: string }>>(`/api/menus/${menuId}/sections/reorder`, { order }, token);