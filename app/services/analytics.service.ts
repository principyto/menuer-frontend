import { get, post } from '@lib';
import type { ApiEnvelope } from '@appTypes';

export interface MenuAnalytics {
  totalViews: number;
  totalItemClicks: number;
  totalSectionExpands: number;
  itemStats: { menuItemId: string; menuItemName: string; clicks: number }[];
  sectionStats: { menuSectionId: string; menuSectionName: string; expands: number }[];
}

export const trackMenuEvent = (
  menuId: string,
  eventType: 'view' | 'item_click' | 'section_expand',
  menuItemId?: string,
  menuSectionId?: string
) =>
  post<void>('/public/analytics/track', { menuId, eventType, menuItemId, menuSectionId });

export const getMenuAnalytics = (
  token: string,
  menuId: string,
  startDate?: string,
  endDate?: string
) => {
  const params = new URLSearchParams();
  if (startDate) params.append('startDate', startDate);
  if (endDate) params.append('endDate', endDate);
  const queryString = params.toString() ? `?${params.toString()}` : '';
  return get<ApiEnvelope<MenuAnalytics>>(`/api/menus/${menuId}/analytics${queryString}`, token);
};
