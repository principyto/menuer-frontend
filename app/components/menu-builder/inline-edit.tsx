import { useState, useRef, useEffect } from 'react';
import { useFetcher } from 'react-router';
import { Input } from '~/components/catalyst/input';

export function InlineEdit({
  value,
  menuId,
}: {
  value: string;
  menuId: string;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const fetcher = useFetcher();
  const isSaving = fetcher.state !== 'idle';

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  function save() {
    if (draft.trim() && draft !== value) {
      const fd = new FormData();
      fd.set('intent', 'update-menu-name');
      fd.set('menuId', menuId);
      fd.set('name', draft.trim());
      fetcher.submit(fd, { method: 'post' });
    }
    setEditing(false);
  }

  if (editing) {
    return (
      <Input
        ref={inputRef}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={save}
        onKeyDown={(e) => {
          if (e.key === 'Enter') save();
          if (e.key === 'Escape') { setDraft(value); setEditing(false); }
        }}
        className="h-7 max-w-[200px] text-sm font-semibold"
        aria-label="Editar nombre del menú"
      />
    );
  }

  return (
    <button
      onClick={() => setEditing(true)}
      className="flex items-center gap-1 truncate text-sm font-semibold text-zinc-900 hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300"
      aria-label="Editar nombre del menú"
    >
      {isSaving ? 'Guardando...' : value}
      <svg className="size-3 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
      </svg>
    </button>
  );
}
