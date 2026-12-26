import { useNavigate } from 'react-router';
import { Badge } from '~/components/catalyst/badge';
import {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
} from '~/components/catalyst/dropdown';
import type { Menu } from '@appTypes';

function timeAgo(date: string) {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return 'Hace un momento';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `Hace ${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Hace ${hours}h`;
  const days = Math.floor(hours / 24);
  return `Hace ${days}d`;
}

export function MenuListItem({
  menu,
  onDelete,
  onToggleActive,
}: {
  menu: Menu;
  onDelete: () => void;
  onToggleActive: () => void;
}) {
  const navigate = useNavigate();
  const sectionCount = menu.sectionCount ?? menu.sections?.length ?? 0;
  const itemCount = menu.itemCount ?? menu.sections?.reduce((sum, s) => sum + (s.items?.length ?? 0), 0) ?? 0;

  return (
    <li
      className="cursor-pointer rounded-lg border border-zinc-200 bg-white p-4 transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
      onClick={() => navigate(`/menus/${menu.id}`)}
      role="article"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white truncate max-w-[200px]" title={menu.name}>
            {menu.name}
          </h3>
          <Badge color={menu.isActive ? 'green' : 'zinc'}>
            {menu.isActive ? 'Activo' : 'Inactivo'}
          </Badge>
        </div>
        <Dropdown>
          <DropdownButton
            plain
            aria-label={`Opciones del menú: ${menu.name}`}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          >
            <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zm0 6a.75.75 0 110-1.5.75.75 0 010 1.5zm0 6a.75.75 0 110-1.5.75.75 0 010 1.5z" />
            </svg>
          </DropdownButton>
          <DropdownMenu anchor="bottom end">
            <DropdownItem onClick={(e: React.MouseEvent) => { e.stopPropagation(); navigate(`/menus/${menu.id}`); }}>
              Editar
            </DropdownItem>
            <DropdownItem onClick={(e: React.MouseEvent) => { e.stopPropagation(); onToggleActive(); }}>
              {menu.isActive ? 'Desactivar' : 'Activar'}
            </DropdownItem>
            <DropdownItem onClick={(e: React.MouseEvent) => { e.stopPropagation(); onDelete(); }}>
              Eliminar
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>

      {menu.description && (
        <p className="mt-1 text-sm text-zinc-500 truncate">{menu.description}</p>
      )}

      <div className="mt-2 flex items-center gap-2 text-xs text-zinc-400">
        <span
          className="inline-block size-2.5 rounded-full"
          style={{ backgroundColor: menu.layout?.accentColor ?? '#6366f1' }}
        />
        <span>{sectionCount} secciones</span>
        <span>·</span>
        <span>{itemCount} platillos</span>
      </div>

      <div className="mt-1.5 flex items-center gap-3 text-xs text-zinc-400">
        <span className="flex items-center gap-1">
          <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {menu.viewCount ?? 0} visitas
        </span>
        <span className="flex items-center gap-1">
          <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
          </svg>
          {timeAgo(menu.updatedAt ?? menu.createdAt)}
        </span>
      </div>
    </li>
  );
}
