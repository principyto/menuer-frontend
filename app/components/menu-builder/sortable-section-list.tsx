import { useState } from 'react';
import { useFetcher, useRevalidator } from 'react-router';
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
import { reorderSections } from '@services';
import { SectionCard } from './section-card';
import { Button } from '~/components/catalyst/button';
import type { MenuSection } from '@appTypes';

function SortableSectionItem({
  section,
  index,
  isExpanded,
  onToggleExpand,
  menuId,
  isFirst,
  isLast,
  allSectionIds,
  allSections,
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
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <li ref={setNodeRef} style={style} {...attributes}>
      <SectionCard
        section={section}
        index={index}
        isExpanded={isExpanded}
        onToggleExpand={onToggleExpand}
        menuId={menuId}
        isFirst={isFirst}
        isLast={isLast}
        allSectionIds={allSectionIds}
        allSections={allSections}
        dragListeners={listeners}
      />
    </li>
  );
}

export function SortableSectionList({
  sections: initialSections,
  menuId,
  token,
}: {
  sections: MenuSection[];
  menuId: string;
  token: string;
}) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [sections, setSections] = useState(initialSections);
  const [snapshot, setSnapshot] = useState(() => JSON.stringify(initialSections));
  const createFetcher = useFetcher();
  const revalidator = useRevalidator();

  // Sync with loader data on any content change
  const incoming = JSON.stringify(initialSections);
  if (incoming !== snapshot) {
    setSections(initialSections);
    setSnapshot(incoming);
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const toggle = (id: string) =>
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); } else { next.add(id); }
      return next;
    });

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = sections.findIndex((s) => s.id === active.id);
    const newIndex = sections.findIndex((s) => s.id === over.id);
    const reordered = arrayMove(sections, oldIndex, newIndex);
    setSections(reordered);

    try {
      await reorderSections(token, menuId, reordered.map((s) => s.id));
      revalidator.revalidate();
    } catch {
      setSections(initialSections);
    }
  }

  if (sections.length === 0) {
    return (
      <div className="mt-8 text-center">
        <p className="text-sm text-zinc-500">Este menú no tiene secciones</p>
        <createFetcher.Form method="post" className="mt-3">
          <input type="hidden" name="intent" value="create-section" />
          <input type="hidden" name="menuId" value={menuId} />
          <input type="hidden" name="name" value="Nueva sección" />
          <Button type="submit" color="dark/zinc">Añadir primera sección</Button>
        </createFetcher.Form>
      </div>
    );
  }

  const sectionIds = sections.map((s) => s.id);

  return (
    <div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sectionIds} strategy={verticalListSortingStrategy}>
          <ul role="list" className="space-y-2">
            {sections.map((section, index) => (
              <SortableSectionItem
                key={section.id}
                section={section}
                index={index}
                isExpanded={expandedIds.has(section.id)}
                onToggleExpand={() => toggle(section.id)}
                menuId={menuId}
                isFirst={index === 0}
                isLast={index === sections.length - 1}
                allSectionIds={sectionIds}
                allSections={sections}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
      <createFetcher.Form method="post" className="mt-3">
        <input type="hidden" name="intent" value="create-section" />
        <input type="hidden" name="menuId" value={menuId} />
        <input type="hidden" name="name" value="Nueva sección" />
        <Button type="submit" plain className="w-full text-sm">
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Añadir sección
        </Button>
      </createFetcher.Form>
    </div>
  );
}
