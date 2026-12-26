import { useState, useEffect } from 'react';
import { formatPrice, getSectionColor } from '@lib';
import { TAG_CONFIG } from './tag-selector';
import type { Menu, MenuItem, Theme } from '@appTypes';

/* ── Tag colors for preview ── */
const TAG_COLORS: Record<string, { bg: string; text: string }> = {
  vegetarian: { bg: '#DCFCE7', text: '#166534' },
  vegan: { bg: '#D1FAE5', text: '#065F46' },
  'gluten-free': { bg: '#FEF3C7', text: '#92400E' },
  'dairy-free': { bg: '#E0F2FE', text: '#075985' },
  'contains-nuts': { bg: '#FFEDD5', text: '#9A3412' },
  spicy: { bg: '#FEE2E2', text: '#991B1B' },
  halal: { bg: '#F3E8FF', text: '#6B21A8' },
  kosher: { bg: '#E0E7FF', text: '#3730A3' },
};

/* ── Item Card ── */
function PreviewItemCard({ item }: { item: MenuItem }) {
  return (
    <div className="rounded-xl bg-zinc-50 px-3.5 py-3">
      <div className="flex items-start gap-2.5">
        {item.imageUrl && (
          <img src={item.imageUrl} alt="" className="size-14 shrink-0 rounded-lg object-cover" />
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-zinc-900" style={{ fontSize: 13, fontWeight: 600 }}>
            {item.name}
          </p>
          {item.description && (
            <p
              className="mt-0.5 text-zinc-400"
              style={{ fontSize: 11, lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
            >
              {item.description}
            </p>
          )}
          {item.tags.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-1">
              {item.tags.slice(0, 3).map((tag) => {
                const c = TAG_COLORS[tag] ?? { bg: '#F3F4F6', text: '#374151' };
                const cfg = TAG_CONFIG.find((t) => t.value === tag);
                return (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full px-1.5 py-0.5"
                    style={{ fontSize: 9, fontWeight: 500, backgroundColor: c.bg, color: c.text }}
                  >
                    {cfg?.label ?? tag}
                  </span>
                );
              })}
            </div>
          )}
          <span className="mt-1 inline-block text-zinc-900" style={{ fontSize: 12, fontWeight: 700 }}>
            {formatPrice(item.price)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Main Preview ── */
export function MenuPreview({ menu, theme }: { menu: Menu; theme: Theme | null }) {
  const visibleSections = (menu.sections ?? []).filter((s) => s.isVisible);
  const [activeId, setActiveId] = useState(visibleSections[0]?.id ?? '');

  // Keep activeId in sync when sections change
  useEffect(() => {
    if (visibleSections.length > 0 && !visibleSections.find((s) => s.id === activeId)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveId(visibleSections[0].id);
    }
  }, [visibleSections, activeId]);

  if (visibleSections.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-4">
        <p className="text-xs text-zinc-400">Vista previa vacía</p>
      </div>
    );
  }

  const allSections = menu.sections ?? [];
  const activeSection = visibleSections.find((s) => s.id === activeId) ?? visibleSections[0];
  const availableItems = (activeSection.items ?? []).filter((i) => i.isAvailable);

  // Map section id → index in full array (matches left panel colors)
  const sectionIndexMap = new Map(allSections.map((s, i) => [s.id, i]));
  return (
    <div className="flex h-full flex-col bg-white font-sans" style={theme?.fontFamily ? { fontFamily: theme.fontFamily } : undefined}>
      {/* Restaurant header */}
      <div className="px-5 pt-4 pb-3">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-zinc-900">
            <svg className="size-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.379a48.474 48.474 0 00-6-.371c-2.032 0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12M16.5 8.25V4.125a2.625 2.625 0 00-5.25 0v.003c0 .067.01.13.027.193a2.637 2.637 0 00-.027.193V8.25" />
            </svg>
          </div>
          <div>
            <p className="text-zinc-900" style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em' }}>
              La Casa del Sabor
            </p>
            <p className="text-zinc-400" style={{ fontSize: 11 }}>{menu.name}</p>
          </div>
        </div>

        {/* Search bar (decorative) */}
        <div className="mt-2 flex items-center gap-2 rounded-full bg-zinc-100 px-3.5 py-2">
          <svg className="size-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <span className="text-zinc-400" style={{ fontSize: 12 }}>Buscar platillos...</span>
        </div>
      </div>

      {/* Section tabs */}
      <div className="px-5 pb-3">
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {visibleSections.map((s) => {
            const isActive = s.id === activeId;
            const color = getSectionColor(sectionIndexMap.get(s.id) ?? 0);
            return (
              <button
                key={s.id}
                onClick={() => setActiveId(s.id)}
                className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 transition-all"
                style={{
                  fontSize: 11,
                  fontWeight: isActive ? 600 : 500,
                  backgroundColor: color,
                  color: '#3f3f46',
                  opacity: isActive ? 1 : 0.55,
                }}
              >
                <span style={{ fontSize: 13 }}>{s.layout?.iconEmoji ?? '🍽️'}</span>
                {s.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active section content */}
      <div className="flex-1 overflow-y-auto px-5 pb-6" aria-live="polite">
        <p className="mb-2.5 flex items-center gap-2 text-zinc-900" style={{ fontSize: 14, fontWeight: 700 }}>
          <span>{activeSection.layout?.iconEmoji ?? '🍽️'}</span>
          {activeSection.name}
        </p>
        {availableItems.length > 0 ? (
          <div className="space-y-2">
            {availableItems.map((item) => (
              <PreviewItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <p className="py-6 text-center text-zinc-400" style={{ fontSize: 11 }}>Sin artículos</p>
        )}
      </div>
    </div>
  );
}
