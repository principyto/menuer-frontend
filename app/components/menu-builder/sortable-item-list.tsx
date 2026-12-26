import { useState } from 'react';
import { useRevalidator } from 'react-router';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { reorderItems } from '@services';
import { ItemRow } from './item-row';
import { ItemFormDialog } from './item-form-dialog';
import { DeleteItemDialog } from './delete-item-dialog';
import { Button } from '~/components/catalyst/button';
import type { MenuItem, MenuSection } from '@appTypes';

function SortableItemRow({
  item,
  onEdit,
  onDelete,
}: {
  item: MenuItem;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <li ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <ItemRow item={item} onEdit={onEdit} onDelete={onDelete} />
    </li>
  );
}

export function SortableItemList({
  items: initialItems,
  sectionId,
  allSections,
  token,
}: {
  items: MenuItem[];
  sectionId: string;
  allSections: MenuSection[];
  token: string;
}) {
  const [items, setItems] = useState(initialItems);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [deleteItem, setDeleteItem] = useState<MenuItem | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const revalidator = useRevalidator();

  // Sync with loader data
  if (initialItems !== items && initialItems.map(i => i.id).join() !== items.map(i => i.id).join()) {
    setItems(initialItems);
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((i) => i.id === active.id);
    const newIndex = items.findIndex((i) => i.id === over.id);
    const reordered = arrayMove(items, oldIndex, newIndex);
    setItems(reordered);

    try {
      await reorderItems(token, sectionId, reordered.map((i) => i.id));
      revalidator.revalidate();
    } catch {
      setItems(initialItems);
    }
  }

  if (items.length === 0) {
    return (
      <div className="py-2 text-center">
        <p className="text-xs text-zinc-400">Sin artículos en esta sección</p>
        <Button plain className="mt-1 text-xs" onClick={() => setCreateOpen(true)}>
          <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Añadir artículo
        </Button>
        <ItemFormDialog open={createOpen} onClose={() => setCreateOpen(false)} sectionId={sectionId} allSections={allSections} />
      </div>
    );
  }

  return (
    <div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          <ul role="list" className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {items.map((item) => (
              <SortableItemRow
                key={item.id}
                item={item}
                onEdit={() => setEditItem(item)}
                onDelete={() => setDeleteItem(item)}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
      <Button plain className="mt-2 w-full text-xs" onClick={() => setCreateOpen(true)}>
        <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Añadir artículo
      </Button>

      <ItemFormDialog open={createOpen} onClose={() => setCreateOpen(false)} sectionId={sectionId} allSections={allSections} />
      {editItem && <ItemFormDialog open onClose={() => setEditItem(null)} sectionId={sectionId} item={editItem} allSections={allSections} />}
      {deleteItem && <DeleteItemDialog open onClose={() => setDeleteItem(null)} itemId={deleteItem.id} itemName={deleteItem.name} />}
    </div>
  );
}
