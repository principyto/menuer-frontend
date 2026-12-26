import { get, post, put, del } from '@lib';
import type { ApiEnvelope, Table } from '@appTypes';

export const getTables = (token: string) => get<ApiEnvelope<Table[]>>('/api/tables', token);
export const getTable = (token: string, id: string) => get<ApiEnvelope<Table>>(`/api/tables/${id}`, token);
export const createTable = (token: string, data: Record<string, unknown>) => post<ApiEnvelope<Table>>('/api/tables', data, token);
export const updateTable = (token: string, id: string, data: Record<string, unknown>) => put<ApiEnvelope<Table>>(`/api/tables/${id}`, data, token);
export const deleteTable = (token: string, id: string) => del<ApiEnvelope<{ message: string }>>(`/api/tables/${id}`, token);