import { get, post, patch } from '@lib';
import type { ApiEnvelope, PaginatedResponse, CorteDeCaja, CortePreview } from '@appTypes';

export const getCortePreview = (token: string, date: string, shift?: string) => get<ApiEnvelope<CortePreview>>(`/api/cortes/preview/${date}${shift ? `/${shift}` : ''}`, token);
export const createCorte = (token: string, data: Record<string, unknown>) => post<ApiEnvelope<CorteDeCaja>>('/api/cortes', data, token);
export const getCortes = (token: string, params?: string) => get<ApiEnvelope<PaginatedResponse<CorteDeCaja>>>(`/api/cortes${params ? `?${params}` : ''}`, token);
export const getCorte = (token: string, id: string) => get<ApiEnvelope<CorteDeCaja>>(`/api/cortes/${id}`, token);
export const updateCorte = (token: string, id: string, data: Record<string, unknown>) => patch<ApiEnvelope<CorteDeCaja>>(`/api/cortes/${id}`, data, token);