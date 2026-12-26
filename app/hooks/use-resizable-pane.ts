import { useCallback, useRef, useState } from 'react';

const STORAGE_KEY = 'menu-builder-pane-ratio';

export function useResizablePane(defaultRatio = 0.4, minRatio = 0.3, maxRatio = 0.7) {
  const [ratio, setRatio] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const val = parseFloat(stored);
        if (val >= minRatio && val <= maxRatio) return val;
      }
    // eslint-disable-next-line no-empty
    } catch {}
    return defaultRatio;
  });

  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const clamp = useCallback((v: number) => Math.min(maxRatio, Math.max(minRatio, v)), [minRatio, maxRatio]);

  const persist = useCallback((v: number) => {
    // eslint-disable-next-line no-empty
    try { localStorage.setItem(STORAGE_KEY, String(v)); } catch {}
  }, []);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    e.preventDefault();
    isDragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const next = clamp((e.clientX - rect.left) / rect.width);
    setRatio(next);
  }, [clamp]);

  const onPointerUp = useCallback(() => {
    if (isDragging.current) {
      isDragging.current = false;
      setRatio((r) => { persist(r); return r; });
    }
  }, [persist]);

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const delta = e.key === 'ArrowLeft' ? -0.01 : 0.01;
      setRatio((r) => { const next = clamp(r + delta); persist(next); return next; });
    }
  }, [clamp, persist]);

  return { ratio, containerRef, onPointerDown, onPointerMove, onPointerUp, onKeyDown };
}
