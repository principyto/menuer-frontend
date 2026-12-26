import { getSectionColor } from '@lib';
import { PreviewItem } from './preview-item';
import type { MenuSection, Theme } from '@appTypes';

export function PreviewSection({
  section,
  index,
  theme,
}: {
  section: MenuSection;
  index: number;
  theme: Theme | null;
}) {
  const emoji = section.layout?.iconEmoji ?? '🍽️';

  return (
    <div className="mb-3">
      <div
        className="flex items-center gap-1.5 rounded-t-lg px-3 py-2"
        style={{ backgroundColor: getSectionColor(index) }}
      >
        <span className="text-sm">{emoji}</span>
        <span className="text-xs font-semibold text-zinc-800">{section.name}</span>
      </div>
      <div className="space-y-2 px-2 py-2">
        {(section.items ?? []).map((item) => (
          <PreviewItem key={item.id} item={item} theme={theme} />
        ))}
        {(!section.items || section.items.length === 0) && (
          <p className="py-2 text-center text-[10px] text-zinc-400">Sin artículos</p>
        )}
      </div>
    </div>
  );
}
