import { useEffect, useRef, useState } from 'react';

export type SSEStatus = 'connecting' | 'connected' | 'disconnected';

export function useSSE<T>(url: string | null, onMessage: (event: T) => void) {
  const [status, setStatus] = useState<SSEStatus>('disconnected');
  const retriesRef = useRef(0);
  const onMessageRef = useRef(onMessage);
  useEffect(() => {
    onMessageRef.current = onMessage;
  });

  useEffect(() => {
    if (!url) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus('disconnected');
      return;
    }

    let es: EventSource;
    let timer: ReturnType<typeof setTimeout>;

    function connect() {
      setStatus('connecting');
      es = new EventSource(url!);

      es.onopen = () => {
        setStatus('connected');
        retriesRef.current = 0;
      };

      es.onmessage = (e) => {
        try {
          onMessageRef.current(JSON.parse(e.data));
        } catch { /* ignore parse errors */ }
      };

      es.onerror = () => {
        es.close();
        setStatus('disconnected');
        const delay = Math.min(1000 * 2 ** retriesRef.current, 30000);
        retriesRef.current++;
        timer = setTimeout(connect, delay);
      };
    }

    connect();
    return () => { es?.close(); clearTimeout(timer); };
  }, [url]);

  return status;
}