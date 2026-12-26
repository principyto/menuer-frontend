import { get, post, put } from '@lib';
import type { ApiEnvelope, Restaurant, SlugCheck } from '@appTypes';

export const getMyRestaurant = (token: string) => get<ApiEnvelope<Restaurant>>('/api/restaurants/me', token);
export const createRestaurant = (token: string, data: Record<string, unknown>) => post<ApiEnvelope<Restaurant>>('/api/restaurants', data, token);
export const updateRestaurant = (token: string, data: Record<string, unknown>) => put<ApiEnvelope<Restaurant>>('/api/restaurants/me', data, token);
export const checkSlug = (token: string, slug: string) => get<ApiEnvelope<SlugCheck>>(`/api/restaurants/check-slug?slug=${slug}`, token);