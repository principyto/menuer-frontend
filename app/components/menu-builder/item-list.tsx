import { useState } from 'react';
import { Button } from '~/components/catalyst/button';
import { ItemRow } from './item-row';
import { ItemFormDialog } from './item-form-dialog';
import { DeleteItemDialog } from './delete-item-dialog';
import type { MenuItem, MenuSection } from '@appTypes';

export function ItemList({
  items,
  sectionId,
  allSections,
}: {
  items: MenuItem[];
  sectionId: string;
  allSections: MenuSection[];
}) {
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [deleteItem, setDeleteItem] = useState<MenuItem | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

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
        <ItemFormDialog
          open={createOpen}
          onClose={() => setCreateOpen(false)}
          sectionId={sectionId}
          allSections={allSections}
        />
      </div>
    );
  }

  return (
    <div>
      <ul role="list" className="space-y-1.5">
        {items.map((item) => (
          <li key={item.id}>
            <ItemRow
              item={item}
              onEdit={() => setEditItem(item)}
              onDelete={() => setDeleteItem(item)}
            />
          </li>
        ))}
      </ul>
      <Button plain className="mt-2 w-full text-xs" onClick={() => setCreateOpen(true)}>
        <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Añadir artículo
      </Button>

      <ItemFormDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        sectionId={sectionId}
        allSections={allSections}
      />
      {editItem && (
        <ItemFormDialog
          open
          onClose={() => setEditItem(null)}
          sectionId={sectionId}
          item={editItem}
          allSections={allSections}
        />
      )}
      {deleteItem && (
        <DeleteItemDialog
          open
          onClose={() => setDeleteItem(null)}
          itemId={deleteItem.id}
          itemName={deleteItem.name}
        />
      )}
    </div>
  );
}
