import { redirect, useLoaderData } from 'react-router';
import { getTokenFromCookie } from '@lib';
import { getTables } from '@services';
import type { Table } from '@appTypes';
import type { Route } from './+types/tables';
import { Heading, Subheading } from '~/components/catalyst/heading';
import { Divider } from '~/components/catalyst/divider';
import { Badge } from '~/components/catalyst/badge';

export async function loader({ request }: Route.LoaderArgs) {
  const token = getTokenFromCookie(request);
  if (!token) throw redirect('/login');
  try {
    const res = await getTables(token);
    const tables: Table[] = res.data ?? [];
    return { tables };
  } catch {
    return { tables: [] as Table[] };
  }
}

export default function TablesPage() {
  const { tables } = useLoaderData<typeof loader>();

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <Heading>Mesas</Heading>
          <Subheading className="mt-1">{tables.length} mesas registradas</Subheading>
        </div>
      </div>

      <Divider className="mt-4" />

      {tables.length === 0 ? (
        <div className="mt-12 flex flex-col items-center text-center">
          <p className="text-sm text-zinc-500">No hay mesas registradas</p>
        </div>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tables.map((table: Table) => (
            <li
              key={table.id}
              className="flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-zinc-900 dark:text-white">
                  Mesa {table.tableNumber}
                </span>
                <Badge color={table.isActive ? 'green' : 'zinc'}>
                  {table.isActive ? 'Activa' : 'Inactiva'}
                </Badge>
              </div>
              <p className="text-sm text-zinc-500">Capacidad: {table.capacity} personas</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
