import { get } from '@lib';
import type { ApiEnvelope, Order, MenuSection, Theme, BusinessHour } from '@appTypes';

export interface PublicMenuResponse {
  restaurant: {
    name: string;
    description: string | null;
    logoUrl: string | null;
    businessHours: BusinessHour[];
    timezone: string;
  };
  menu: {
    name: string;
    description: string | null;
    sections: MenuSection[];
  };
  theme: Theme;
}

export const getPublicMenu = (slug: string) =>
  get<ApiEnvelope<PublicMenuResponse>>(`/public/menu/${slug}`);

export const getCurrentCustomerOrder = (sessionToken: string) =>
  get<ApiEnvelope<Order | null>>(`/customer/orders/${sessionToken}/current`);
