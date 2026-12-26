import { createPortal } from 'react-dom';
import { DragOverlay as DndDragOverlay } from '@dnd-kit/core';
import type { Active } from '@dnd-kit/core';

export function DragOverlay({
  active,
  children,
}: {
  active: Active | null;
  children: React.ReactNode;
}) {
  if (!active) return null;

  return createPortal(
    <DndDragOverlay>
      <div className="rounded-lg border border-zinc-200 bg-white p-3 opacity-90 shadow-xl dark:border-zinc-700 dark:bg-zinc-900">
        {children}
      </div>
    </DndDragOverlay>,
    document.body
  );
}
