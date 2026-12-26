import { post, put, del } from '@lib';
import type { ApiEnvelope, MenuItem } from '@appTypes';

export const createItem = (token: string, sectionId: string, data: Record<string, unknown>) => post<ApiEnvelope<MenuItem>>(`/api/sections/${sectionId}/items`, data, token);
export const updateItem = (token: string, id: string, data: Record<string, unknown>) => put<ApiEnvelope<MenuItem>>(`/api/items/${id}`, data, token);
export const deleteItem = (token: string, id: string) => del<ApiEnvelope<{ message: string }>>(`/api/items/${id}`, token);
export const moveItem = (token: string, id: string, data: { sectionId: string; position?: number }) => put<ApiEnvelope<MenuItem>>(`/api/items/${id}/move`, data, token);
export const reorderItems = (token: string, sectionId: string, order: string[]) => put<ApiEnvelope<{ message: string }>>(`/api/sections/${sectionId}/items/reorder`, { order }, token);