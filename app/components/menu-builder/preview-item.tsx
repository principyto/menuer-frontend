import clsx from 'clsx';
import { Badge } from '~/components/catalyst/badge';
import { TAG_CONFIG } from './tag-selector';
import { formatPrice } from '@lib';
import type { MenuItem } from '@appTypes';
import type { Theme } from '@appTypes';

export function PreviewItem({ item, theme }: { item: MenuItem; theme: Theme | null }) {
  const unavailable = !item.isAvailable;

  return (
    <div className={clsx('rounded-lg bg-white p-2 shadow-sm', unavailable && 'opacity-50')}>
      {item.imageUrl && (
        <img
          src={item.imageUrl}
          alt=""
          className="mb-2 h-28 w-full rounded-md object-cover"
        />
      )}
      <div className="flex items-start justify-between gap-1">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-zinc-900 truncate">{item.name}</p>
          {item.description && (
            <p className="mt-0.5 text-[10px] text-zinc-500 line-clamp-2">{item.description}</p>
          )}
          {item.tags.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-0.5">
              {item.tags.map((tag) => {
                const cfg = TAG_CONFIG.find((t) => t.value === tag);
                return cfg ? (
                  <Badge key={tag} color={cfg.color} className="text-[8px] px-1 py-0">{cfg.label}</Badge>
                ) : null;
              })}
            </div>
          )}
        </div>
        <span className="text-xs font-bold whitespace-nowrap" style={{ color: theme?.accentColor ?? '#6366f1' }}>
          {formatPrice(item.price)}
        </span>
      </div>
      {unavailable && (
        <div className="mt-1 rounded bg-zinc-100 px-1.5 py-0.5 text-center text-[9px] font-medium text-zinc-500">
          No disponible
        </div>
      )}
    </div>
  );
}
