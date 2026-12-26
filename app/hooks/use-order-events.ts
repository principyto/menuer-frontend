import { useCallback, useState } from 'react';
import { useSSE } from './use-sse';
import { env } from '@config';
import type { OrderChannelEvent } from '@appTypes';

export function useOrderEvents(token: string | null, restaurantId: string | null) {
  const [lastEvent, setLastEvent] = useState<OrderChannelEvent | null>(null);
  const url = token && restaurantId ? `${env.apiUrl}/sse/restaurants/${restaurantId}/orders?token=${token}` : null;
  const onMessage = useCallback((e: OrderChannelEvent) => setLastEvent(e), []);
  const status = useSSE(url, onMessage);
  return { status, lastEvent };
}