import { useCallback, useState } from 'react';
import { useSSE } from './use-sse';
import { env } from '@config';
import type { KitchenChannelEvent } from '@appTypes';

export function useKitchenEvents(token: string | null, restaurantId: string | null) {
  const [lastEvent, setLastEvent] = useState<KitchenChannelEvent | null>(null);
  const url = token && restaurantId ? `${env.apiUrl}/sse/restaurants/${restaurantId}/kitchen?token=${token}` : null;
  const onMessage = useCallback((e: KitchenChannelEvent) => setLastEvent(e), []);
  const status = useSSE(url, onMessage);
  return { status, lastEvent };
}