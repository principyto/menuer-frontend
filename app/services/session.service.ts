import { post, patch } from '@lib';
import type { ApiEnvelope, TableSession } from '@appTypes';

export const createSession = (token: string, tableId: string, data: Record<string, unknown>) => post<ApiEnvelope<TableSession>>(`/api/tables/${tableId}/sessions`, data, token);
export const closeSession = (token: string, id: string) => patch<ApiEnvelope<TableSession>>(`/api/sessions/${id}/close`, {}, token);