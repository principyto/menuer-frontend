import { redirect, useLoaderData, isRouteErrorResponse, useRouteError } from 'react-router';
import { useMemo, useState } from 'react';
import { getTokenFromCookie, ApiError, getErrorMessage } from '@lib';
import { getMenu, getTheme, updateMenu, createSection, updateSection, deleteSection, reorderSections, createItem, updateItem, deleteItem, reorderItems, moveItem } from '@services';
import { sectionSchema, itemSchema } from '@schemas';
import type { Route } from './+types/menu-editor';
import type { MenuSection } from '@appTypes';

import { EditorHeader } from '~/components/menu-builder/editor-header';
import { EditorBreadcrumb } from '~/components/menu-builder/editor-breadcrumb';
import { SplitPane } from '~/components/menu-builder/split-pane';
import { MobileFrame } from '~/components/menu-builder/mobile-frame';
import { SortableSectionList } from '~/components/menu-builder/sortable-section-list';
import { MenuPreview } from '~/components/menu-builder/menu-preview';
import { DeviceSelector } from '~/components/menu-builder/device-selector';
import { MenuSearch } from '~/components/menu-builder/menu-search';
import { PreviewToggle } from '~/components/menu-builder/preview-toggle';
import { Heading } from '~/components/catalyst/heading';
import { Text } from '~/components/catalyst/text';
import { Button } from '~/components/catalyst/button';

// ─── Loader ──────────────────────────────────────────────
export async function loader({ request, params }: Route.LoaderArgs) {
  const token = getTokenFromCookie(request);
  if (!token) throw redirect('/login');
  try {
    const { data: menu } = await getMenu(token, params.menuId!);
    let theme = null;
    // eslint-disable-next-line no-empty
    try { theme = (await getTheme(token)).data; } catch {}
    return { menu, theme, token };
  } catch {
    throw new Response('Menú no encontrado', { status: 404 });
  }
}

// ─── Action ──────────────────────────────────────────────
export async function action({ request, params }: Route.ActionArgs) {
  const token = getTokenFromCookie(request);
  if (!token) throw redirect('/login');
  const formData = await request.formData();
  const intent = formData.get('intent') as string;

  try {
    switch (intent) {
      case 'update-menu-name': {
        const menuId = (formData.get('menuId') as string) || params.menuId!;
        const name = formData.get('name') as string;
        if (!name?.trim()) return { error: 'El nombre es requerido' };
        await updateMenu(token, menuId, { name: name.trim() });
        return { ok: true };
      }
      case 'create-section': {
        const menuId = (formData.get('menuId') as string) || params.menuId!;
        const name = (formData.get('name') as string) || 'Nueva sección';
        await createSection(token, menuId, { name, iconEmoji: '🍽️' });
        return { ok: true };
      }
      case 'update-section': {
        const sectionId = formData.get('sectionId') as string;
        const result = sectionSchema.safeParse({
          name: formData.get('name'),
          description: formData.get('description') || undefined,
          isVisible: formData.get('isVisible') === 'on',
        });
        if (!result.success) return { errors: result.error.flatten().fieldErrors };
        const emoji = formData.get('emoji') as string;
        await updateSection(token, sectionId, { ...result.data, iconEmoji: emoji || null });
        return { ok: true };
      }
      case 'delete-section': {
        await deleteSection(token, formData.get('sectionId') as string);
        return { ok: true };
      }
      case 'reorder-sections': {
        const menuId = (formData.get('menuId') as string) || params.menuId!;
        const order = JSON.parse(formData.get('order') as string);
        await reorderSections(token, menuId, order);
        return { ok: true };
      }
      case 'toggle-visibility': {
        const sectionId = formData.get('sectionId') as string;
        const isVisible = formData.get('isVisible') === 'true';
        await updateSection(token, sectionId, { isVisible });
        return { ok: true };
      }
      case 'create-item': {
        const sectionId = formData.get('sectionId') as string;
        const tags = JSON.parse((formData.get('tags') as string) || '[]');
        const result = itemSchema.safeParse({
          name: formData.get('name'),
          description: (formData.get('description') as string) || undefined,
          price: parseFloat(formData.get('price') as string),
          imageUrl: (formData.get('imageUrl') as string) || undefined,
          isAvailable: formData.get('isAvailable') === 'on',
          tags,
        });
        if (!result.success) return { errors: result.error.flatten().fieldErrors };
        await createItem(token, sectionId, result.data);
        return { ok: true };
      }
      case 'update-item': {
        const itemId = formData.get('itemId') as string;
        const tags = JSON.parse((formData.get('tags') as string) || '[]');
        const result = itemSchema.safeParse({
          name: formData.get('name'),
          description: (formData.get('description') as string) || undefined,
          price: parseFloat(formData.get('price') as string),
          imageUrl: (formData.get('imageUrl') as string) || undefined,
          isAvailable: formData.get('isAvailable') === 'on',
          tags,
        });
        if (!result.success) return { errors: result.error.flatten().fieldErrors };
        await updateItem(token, itemId, result.data);
        return { ok: true };
      }
      case 'delete-item': {
        await deleteItem(token, formData.get('itemId') as string);
        return { ok: true };
      }
      case 'reorder-items': {
        const sectionId = formData.get('sectionId') as string;
        const order = JSON.parse(formData.get('order') as string);
        await reorderItems(token, sectionId, order);
        return { ok: true };
      }
      case 'move-item': {
        const itemId = formData.get('itemId') as string;
        const targetSectionId = formData.get('targetSectionId') as string;
        await moveItem(token, itemId, { sectionId: targetSectionId });
        return { ok: true };
      }
      case 'toggle-availability': {
        const itemId = formData.get('itemId') as string;
        const isAvailable = formData.get('isAvailable') === 'true';
        await updateItem(token, itemId, { isAvailable });
        return { ok: true };
      }
      default:
        return { error: 'Acción no reconocida' };
    }
  } catch (e) {
    if (e instanceof ApiError && e.status === 409) return { error: 'Los datos fueron modificados' };
    if (e instanceof ApiError) return { error: getErrorMessage(e.code) };
    return { error: 'Ocurrió un error inesperado' };
  }
}

// ─── Helpers ─────────────────────────────────────────────
function filterSections(sections: MenuSection[], query: string): MenuSection[] {
  if (!query) return sections;
  const q = query.toLowerCase();
  return sections
    .map((s) => {
      const nameMatch = s.name.toLowerCase().includes(q);
      const filteredItems = (s.items ?? []).filter(
        (i) => i.name.toLowerCase().includes(q) || i.description?.toLowerCase().includes(q)
      );
      if (nameMatch) return s;
      if (filteredItems.length > 0) return { ...s, items: filteredItems };
      return null;
    })
    .filter(Boolean) as MenuSection[];
}

// ─── Component ───────────────────────────────────────────
export default function MenuEditorPage() {
  const { menu, theme, token } = useLoaderData<typeof loader>();
  const [deviceWidth, setDeviceWidth] = useState(375);
  const [search, setSearch] = useState('');

  const filteredSections = useMemo(
    () => filterSections(menu.sections ?? [], search),
    [menu.sections, search]
  );

  return (
    <div className="flex h-[calc(100vh-64px)] flex-col">
      <EditorHeader menu={menu} />
      <SplitPane
        left={
          <div>
            <EditorBreadcrumb menuName={menu.name} />
            <div className="px-4 pb-4">
              <Heading level={2}>Editor de menú</Heading>
              <Text className="mt-1 text-zinc-500">Arrastra para reordenar secciones</Text>
              <div className="mt-3">
                <MenuSearch value={search} onChange={setSearch} />
              </div>
              {search && filteredSections.length === 0 ? (
                <p className="mt-6 text-center text-sm text-zinc-400">Sin resultados</p>
              ) : (
                <div className="mt-3">
                  <SortableSectionList sections={filteredSections} menuId={menu.id} token={token} />
                </div>
              )}
            </div>
          </div>
        }
        right={
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-center gap-2 border-b border-zinc-200 px-4 py-2 dark:border-zinc-800">
              <DeviceSelector selected={deviceWidth} onChange={setDeviceWidth} />
            </div>
            <MobileFrame width={deviceWidth}>
              <MenuPreview menu={menu} theme={theme} />
            </MobileFrame>
          </div>
        }
      />
      <PreviewToggle menu={menu} theme={theme} />
    </div>
  );
}

// ─── ErrorBoundary ───────────────────────────────────────
export function ErrorBoundary() {
  const error = useRouteError();
  const is404 = isRouteErrorResponse(error) && error.status === 404;

  return (
    <div className="flex h-[50vh] flex-col items-center justify-center text-center">
      <Heading>{is404 ? 'Menú no encontrado' : 'Error al cargar el menú'}</Heading>
      <Text className="mt-2 text-zinc-500">
        {is404
          ? 'El menú que buscas no existe o fue eliminado.'
          : 'Ocurrió un error inesperado. Intenta de nuevo.'}
      </Text>
      <Button href="/menus" className="mt-4">Volver a menús</Button>
    </div>
  );
}
