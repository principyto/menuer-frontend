import { useFetcher } from 'react-router';
import { useState } from 'react';
import { Button } from '~/components/catalyst/button';
import { SectionCard } from './section-card';
import type { MenuSection } from '@appTypes';

export function SectionList({
  sections,
  menuId,
}: {
  sections: MenuSection[];
  menuId: string;
}) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const createFetcher = useFetcher();

  const toggle = (id: string) =>
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); } else { next.add(id); }
      return next;
    });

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

  return (
    <div>
      <ul role="list" className="space-y-2">
        {sections.map((section, index) => (
          <li key={section.id}>
            <SectionCard
              section={section}
              index={index}
              isExpanded={expandedIds.has(section.id)}
              onToggleExpand={() => toggle(section.id)}
              menuId={menuId}
              isFirst={index === 0}
              isLast={index === sections.length - 1}
              allSectionIds={sections.map((s) => s.id)}
              allSections={sections}
            />
          </li>
        ))}
      </ul>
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
