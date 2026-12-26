import { useCallback, useState } from 'react';
import { useSSE } from './use-sse';
import { env } from '@config';
import type { CustomerChannelEvent } from '@appTypes';

export function useCustomerStatus(sessionToken: string | null) {
  const [lastEvent, setLastEvent] = useState<CustomerChannelEvent | null>(null);
  const url = sessionToken ? `${env.apiUrl}/sse/sessions/${sessionToken}/status` : null;
  const onMessage = useCallback((e: CustomerChannelEvent) => setLastEvent(e), []);
  const status = useSSE(url, onMessage);
  return { status, lastEvent };
}