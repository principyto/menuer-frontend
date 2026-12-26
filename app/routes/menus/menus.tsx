import { redirect, useFetcher, useLoaderData } from 'react-router';
import { useMemo, useState } from 'react';
import { getTokenFromCookie, ApiError, getErrorMessage } from '@lib';
import { getMenus, createMenu, deleteMenu, updateMenu } from '@services';
import { menuSchema } from '@schemas';
import type { Menu } from '@appTypes';
import type { Route } from './+types/menus';

import { Heading, Subheading } from '~/components/catalyst/heading';
import { Divider } from '~/components/catalyst/divider';
import { Button } from '~/components/catalyst/button';
import { MenuFilters } from '~/components/menus/menu-filters';
import { MenuListItem } from '~/components/menus/menu-list-item';
import { CreateMenuDialog } from '~/components/menus/create-menu-dialog';
import { DeleteMenuDialog } from '~/components/menus/delete-menu-dialog';

// ─── Loader ──────────────────────────────────────────────
export async function loader({ request }: Route.LoaderArgs) {
  const token = getTokenFromCookie(request);
  if (!token) throw redirect('/login');
  try {
    const res = await getMenus(token);
    const menus: Menu[] = res.data.data ?? [];
    return { menus };
  } catch {
    return { menus: [] as Menu[], error: 'No se pudieron cargar los menús' };
  }
}

// ─── Action ──────────────────────────────────────────────
export async function action({ request }: Route.ActionArgs) {
  const token = getTokenFromCookie(request);
  if (!token) throw redirect('/login');
  const formData = await request.formData();
  const intent = formData.get('intent') as string;

  switch (intent) {
    case 'create-menu': {
      const result = menuSchema.safeParse({
        name: formData.get('name'),
        description: formData.get('description') || undefined,
      });
      if (!result.success) {
        return { errors: result.error.flatten().fieldErrors };
      }
      try {
        await createMenu(token, result.data);
        return { ok: true };
      } catch (e) {
        if (e instanceof ApiError) return { error: getErrorMessage(e.code, 'No se pudo crear el menú') };
        return { error: 'No se pudo crear el menú' };
      }
    }
    case 'delete-menu': {
      const menuId = formData.get('menuId') as string;
      try {
        await deleteMenu(token, menuId);
        return { ok: true };
      } catch (e) {
        if (e instanceof ApiError) return { error: getErrorMessage(e.code, 'No se pudo eliminar el menú') };
        return { error: 'No se pudo eliminar el menú' };
      }
    }
    case 'toggle-active': {
      const menuId = formData.get('menuId') as string;
      const isActive = formData.get('isActive') === 'true';
      try {
        await updateMenu(token, menuId, { isActive: !isActive });
        return { ok: true };
      } catch (e) {
        if (e instanceof ApiError && e.status === 409) return { error: 'Los datos fueron modificados' };
        return { error: 'No se pudo actualizar el menú' };
      }
    }
    default:
      return { error: 'Acción no reconocida' };
  }
}

// ─── Component ───────────────────────────────────────────
export default function MenusPage() {
  const { menus } = useLoaderData<typeof loader>();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Menu | null>(null);
  const toggleFetcher = useFetcher();

  const filtered = useMemo(() => {
    let result = menus;
    if (statusFilter === 'active') result = result.filter((m: Menu) => m.isActive);
    if (statusFilter === 'inactive') result = result.filter((m: Menu) => !m.isActive);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (m: Menu) => m.name.toLowerCase().includes(q) || m.description?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [menus, search, statusFilter]);

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <Heading>Menús</Heading>
          <Subheading className="mt-1">Gestiona tus menús digitales</Subheading>
        </div>
        <Button color="dark/zinc" onClick={() => setCreateOpen(true)}>
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Crear menú
        </Button>
      </div>

      <Divider className="mt-4" />

      <div className="mt-4">
        <MenuFilters
          search={search}
          onSearchChange={setSearch}
          status={statusFilter}
          onStatusChange={setStatusFilter}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 flex flex-col items-center text-center">
          <svg className="size-12 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
          <p className="mt-3 text-sm font-medium text-zinc-900 dark:text-white">
            {menus.length === 0 ? 'Aún no tienes menús' : 'Sin resultados'}
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            {menus.length === 0
              ? '¡Crea tu primer menú para empezar!'
              : 'Intenta con otros términos de búsqueda'}
          </p>
          {menus.length === 0 && (
            <Button color="dark/zinc" className="mt-4" onClick={() => setCreateOpen(true)}>
              Crear mi primer menú
            </Button>
          )}
        </div>
      ) : (
        <ul role="list" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-busy={false}>
          {filtered.map((menu: Menu) => (
            <MenuListItem
              key={menu.id}
              menu={menu}
              onDelete={() => setDeleteTarget(menu)}
              onToggleActive={() => {
                const fd = new FormData();
                fd.set('intent', 'toggle-active');
                fd.set('menuId', menu.id);
                fd.set('isActive', String(menu.isActive));
                toggleFetcher.submit(fd, { method: 'post' });
              }}
            />
          ))}
        </ul>
      )}

      <CreateMenuDialog open={createOpen} onClose={() => setCreateOpen(false)} />
      {deleteTarget && (
        <DeleteMenuDialog
          open
          onClose={() => setDeleteTarget(null)}
          menuId={deleteTarget.id}
          menuName={deleteTarget.name}
        />
      )}
    </>
  );
}
