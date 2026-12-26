import { get, post, put, del } from '@lib';
import type { ApiEnvelope, PaginatedResponse, Menu } from '@appTypes';

export const getMenus = (token: string) => get<ApiEnvelope<PaginatedResponse<Menu>>>('/api/menus', token);
export const getMenu = (token: string, id: string) => get<ApiEnvelope<Menu>>(`/api/menus/${id}`, token);
export const createMenu = (token: string, data: Record<string, unknown>) => post<ApiEnvelope<Menu>>('/api/menus', data, token);
export const updateMenu = (token: string, id: string, data: Record<string, unknown>) => put<ApiEnvelope<Menu>>(`/api/menus/${id}`, data, token);
export const deleteMenu = (token: string, id: string) => del<ApiEnvelope<{ message: string }>>(`/api/menus/${id}`, token);