import { get, post, patch } from '@lib';
import type { ApiEnvelope, PaginatedResponse, Order } from '@appTypes';

export const getOrders = (token: string, params?: string) => get<ApiEnvelope<PaginatedResponse<Order>>>(`/api/orders${params ? `?${params}` : ''}`, token);
export const getOrder = (token: string, id: string) => get<ApiEnvelope<Order>>(`/api/orders/${id}`, token);
export const createOrder = (data: { sessionToken: string; items: { menuItemId: string; quantity: number; specialInstructions?: string }[]; notes?: string }) => post<ApiEnvelope<Order>>('/orders', data);
export const updateOrderStatus = (token: string, id: string, status: string) => patch<ApiEnvelope<Order>>(`/api/orders/${id}/status`, { status }, token);
export const confirmOrder = (token: string, id: string, data?: Record<string, unknown>) => patch<ApiEnvelope<Order>>(`/api/orders/${id}/confirm`, data ?? {}, token);
export const rejectOrder = (token: string, id: string, data: { reason: string; expectedUpdatedAt?: string }) => patch<ApiEnvelope<Order>>(`/api/orders/${id}/reject`, data, token);