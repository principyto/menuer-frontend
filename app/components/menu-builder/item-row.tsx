import { useFetcher } from 'react-router';
import clsx from 'clsx';
import { Badge } from '~/components/catalyst/badge';
import { TAG_CONFIG } from './tag-selector';
import type { MenuItem } from '@appTypes';

export function ItemRow({
  item,
  onEdit,
  onDelete,
}: {
  item: MenuItem;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const availFetcher = useFetcher();
  const isPending = availFetcher.state !== 'idle';
  const optimisticAvailable = isPending
    ? availFetcher.formData?.get('isAvailable') === 'true'
    : item.isAvailable;

  return (
    <div
      className={clsx(
        'flex items-center gap-3 rounded-lg border border-zinc-100 bg-white px-2 py-1.5 transition dark:border-zinc-800 dark:bg-zinc-900',
        !optimisticAvailable && 'grayscale opacity-50'
      )}
    >
      {/* Thumbnail */}
      {item.imageUrl ? (
        <img src={item.imageUrl} alt="" className="size-10 rounded-md object-cover" />
      ) : (
        <div className="flex size-10 items-center justify-center rounded-md bg-zinc-100 text-zinc-300 dark:bg-zinc-800">
          <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
          </svg>
        </div>
      )}

      {/* Info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-medium text-zinc-900 dark:text-white">{item.name}</span>
          {!optimisticAvailable && <Badge color="zinc">No disponible</Badge>}
        </div>
        {item.description && (
          <p className="truncate text-xs text-zinc-400">{item.description}</p>
        )}
        {item.tags.length > 0 && (
          <div className="mt-0.5 flex flex-wrap gap-1">
            {item.tags.map((tag) => {
              const cfg = TAG_CONFIG.find((t) => t.value === tag);
              return cfg ? <Badge key={tag} color={cfg.color} className="text-[10px]">{cfg.label}</Badge> : null;
            })}
          </div>
        )}
      </div>

      {/* Price */}
      <span className="text-sm font-semibold text-zinc-900 dark:text-white whitespace-nowrap">
        ${item.price.toFixed(2)}
      </span>

      {/* Actions */}
      <div className="flex items-center gap-0.5">
        <button
          onClick={() => {
            const fd = new FormData();
            fd.set('intent', 'toggle-availability');
            fd.set('itemId', item.id);
            fd.set('isAvailable', String(!item.isAvailable));
            availFetcher.submit(fd, { method: 'post' });
          }}
          className="rounded p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          aria-label={`${item.isAvailable ? 'Marcar no disponible' : 'Marcar disponible'}: ${item.name}`}
          title={item.isAvailable ? 'Marcar no disponible' : 'Marcar disponible'}
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            {item.isAvailable ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178zM15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12c1.292 4.338 5.31 7.5 10.066 7.5.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
            )}
          </svg>
        </button>
        <button
          onClick={onEdit}
          className="rounded p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          aria-label={`Editar artículo: ${item.name}`}
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
          </svg>
        </button>
        <button
          onClick={onDelete}
          className="rounded p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          aria-label={`Eliminar artículo: ${item.name}`}
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
          </svg>
        </button>
      </div>
    </div>
  );
}
