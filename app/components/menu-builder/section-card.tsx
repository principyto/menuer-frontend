import { useFetcher } from 'react-router';
import { useState } from 'react';
import clsx from 'clsx';
import {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
} from '~/components/catalyst/dropdown';
import { SectionFormDialog } from './section-form-dialog';
import { DeleteSectionDialog } from './delete-section-dialog';
import { ItemList } from './item-list';
import type { MenuSection } from '@appTypes';
import { getSectionColor } from '@lib';
import type { SyntheticListenerMap } from '@dnd-kit/core/dist/hooks/utilities';

export function SectionCard({
  section,
  index,
  isExpanded,
  onToggleExpand,
  menuId,
  isFirst,
  isLast,
  allSectionIds,
  allSections,
  dragListeners,
}: {
  section: MenuSection;
  index: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
  menuId: string;
  isFirst: boolean;
  isLast: boolean;
  allSectionIds: string[];
  allSections: MenuSection[];
  dragListeners?: SyntheticListenerMap;
}) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const reorderFetcher = useFetcher();
  const visibilityFetcher = useFetcher();
  const itemCount = section.items?.length ?? 0;
  const emoji = section.layout?.iconEmoji ?? '🍽️';

  function reorder(direction: 'up' | 'down') {
    const ids = [...allSectionIds];
    const from = ids.indexOf(section.id);
    const to = direction === 'up' ? from - 1 : from + 1;
    [ids[from], ids[to]] = [ids[to], ids[from]];
    const fd = new FormData();
    fd.set('intent', 'reorder-sections');
    fd.set('menuId', menuId);
    fd.set('order', JSON.stringify(ids));
    reorderFetcher.submit(fd, { method: 'post' });
  }

  return (
    <>
      <div
        className={clsx(
          'rounded-lg border',
          section.isVisible
            ? 'border-zinc-200 dark:border-zinc-800'
            : 'border-dashed border-zinc-300 opacity-60 dark:border-zinc-700'
        )}
        style={{ backgroundColor: getSectionColor(index) }}
      >
        <div className="flex items-center gap-2 px-3 py-4">
          {/* Drag handle */}
          <button
            type="button"
            className="flex cursor-grab flex-col gap-0.5 text-zinc-300 hover:text-zinc-500 active:cursor-grabbing dark:text-zinc-600"
            aria-label={`Reordenar: ${section.name}`}
            aria-roledescription="sortable"
            {...dragListeners}
          >
            <svg className="size-4" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="5" cy="3" r="1.5" /><circle cx="11" cy="3" r="1.5" />
              <circle cx="5" cy="8" r="1.5" /><circle cx="11" cy="8" r="1.5" />
              <circle cx="5" cy="13" r="1.5" /><circle cx="11" cy="13" r="1.5" />
            </svg>
          </button>

          {/* Emoji */}
          <span className="flex size-8 items-center justify-center rounded-full bg-zinc-100 text-base dark:bg-zinc-800">
            {emoji}
          </span>

          {/* Name + info */}
          <div className="min-w-0 flex-1">
            <span className="text-sm font-semibold text-zinc-900 dark:text-white truncate block">
              {section.name}
            </span>
            <span className="text-xs text-zinc-400 truncate block">
              {itemCount} platillos{section.description ? ` · ${section.description}` : ''}
            </span>
          </div>

          {/* Actions */}
          <Dropdown>
            <DropdownButton plain aria-label={`Opciones de sección: ${section.name}`}>
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zm0 6a.75.75 0 110-1.5.75.75 0 010 1.5zm0 6a.75.75 0 110-1.5.75.75 0 010 1.5z" />
              </svg>
            </DropdownButton>
            <DropdownMenu anchor="bottom end">
              <DropdownItem onClick={() => setEditOpen(true)}>Editar</DropdownItem>
              {!isFirst && (
                <DropdownItem onClick={() => reorder('up')} aria-label="Mover sección arriba">
                  Mover arriba
                </DropdownItem>
              )}
              {!isLast && (
                <DropdownItem onClick={() => reorder('down')} aria-label="Mover sección abajo">
                  Mover abajo
                </DropdownItem>
              )}
              <DropdownItem
                onClick={() => {
                  const fd = new FormData();
                  fd.set('intent', 'toggle-visibility');
                  fd.set('sectionId', section.id);
                  fd.set('isVisible', String(!section.isVisible));
                  visibilityFetcher.submit(fd, { method: 'post' });
                }}
              >
                {section.isVisible ? 'Ocultar sección' : 'Mostrar sección'}
              </DropdownItem>
              <DropdownItem onClick={() => setDeleteOpen(true)}>Eliminar</DropdownItem>
            </DropdownMenu>
          </Dropdown>

          <button
            onClick={onToggleExpand}
            aria-expanded={isExpanded}
            aria-controls={`section-${section.id}-items`}
            className="rounded p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <svg
              className={clsx('size-4 transition-transform', isExpanded && 'rotate-180')}
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </button>
        </div>

        {isExpanded && (
          <div id={`section-${section.id}-items`} className="rounded-b-lg bg-white px-3 py-2 dark:bg-zinc-900">
            <ItemList items={section.items ?? []} sectionId={section.id} allSections={allSections} />
          </div>
        )}
      </div>

      <SectionFormDialog open={editOpen} onClose={() => setEditOpen(false)} section={section} />
      <DeleteSectionDialog open={deleteOpen} onClose={() => setDeleteOpen(false)} sectionId={section.id} sectionName={section.name} />
    </>
  );
}
