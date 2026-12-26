import type { UserRole } from '@appTypes';

const ROLE_FEATURES: Record<UserRole, string[]> = {
  owner: ['dashboard', 'menus', 'sections', 'products', 'orders', 'kitchen', 'bar', 'cortes', 'tables', 'reports', 'settings', 'support', 'changelog', 'qr-codes'],
  staff: ['dashboard', 'orders', 'cortes', 'tables', 'qr-codes', 'support'],
  kitchen: ['dashboard', 'kitchen', 'orders'],
};

export function canAccess(role: UserRole, feature: string): boolean {
  return ROLE_FEATURES[role]?.includes(feature) ?? false;
}