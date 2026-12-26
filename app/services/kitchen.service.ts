import { get, patch } from '@lib';
import type { ApiEnvelope, Order, OrderItem } from '@appTypes';

export const getKitchenOrders = (token: string, params?: string) => get<ApiEnvelope<Order[]>>(`/api/kitchen/orders${params ? `?${params}` : ''}`, token);
export const updateItemStatus = (token: string, id: string, data: { status: string; expectedUpdatedAt?: string }) => patch<ApiEnvelope<OrderItem>>(`/api/kitchen/order-items/${id}/status`, data, token);
export const startPreparing = (token: string, id: string) => patch<ApiEnvelope<Order>>(`/api/kitchen/orders/${id}/start-preparing`, {}, token);
export const markReady = (token: string, id: string) => patch<ApiEnvelope<Order>>(`/api/kitchen/orders/${id}/mark-ready`, {}, token);