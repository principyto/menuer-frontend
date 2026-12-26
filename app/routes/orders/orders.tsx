import { redirect, useLoaderData } from 'react-router';
import { getTokenFromCookie } from '@lib';
import { getOrders } from '@services';
import type { Order } from '@appTypes';
import type { Route } from './+types/orders';
import { Heading, Subheading } from '~/components/catalyst/heading';
import { Divider } from '~/components/catalyst/divider';
import { Badge } from '~/components/catalyst/badge';

export async function loader({ request }: Route.LoaderArgs) {
  const token = getTokenFromCookie(request);
  if (!token) throw redirect('/login');
  try {
    const res = await getOrders(token);
    const orders: Order[] = res.data.data ?? [];
    const meta = res.data.meta;
    return { orders, meta };
  } catch {
    return { orders: [] as Order[], meta: null };
  }
}

const STATUS_LABEL: Record<string, string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmado',
  preparing: 'Preparando',
  ready: 'Listo',
  completed: 'Completado',
  cancelled: 'Cancelado',
};

const STATUS_COLOR: Record<string, 'yellow' | 'blue' | 'orange' | 'green' | 'zinc' | 'red'> = {
  pending: 'yellow',
  confirmed: 'blue',
  preparing: 'orange',
  ready: 'green',
  completed: 'zinc',
  cancelled: 'red',
};

export default function OrdersPage() {
  const { orders, meta } = useLoaderData<typeof loader>();

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <Heading>Órdenes</Heading>
          <Subheading className="mt-1">
            {meta ? `${meta.total} órdenes en total` : 'Historial de órdenes'}
          </Subheading>
        </div>
      </div>

      <Divider className="mt-4" />

      {orders.length === 0 ? (
        <div className="mt-12 flex flex-col items-center text-center">
          <p className="text-sm text-zinc-500">No hay órdenes para mostrar</p>
        </div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700">
          <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-700">
            <thead className="bg-zinc-50 dark:bg-zinc-800">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Estado</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Total</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 bg-white dark:bg-zinc-900">
              {orders.map((order: Order) => (
                <tr key={order.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="px-4 py-3 text-sm font-mono text-zinc-500">{order.id.slice(0, 8)}…</td>
                  <td className="px-4 py-3">
                    <Badge color={STATUS_COLOR[order.status] ?? 'zinc'}>
                      {STATUS_LABEL[order.status] ?? order.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-zinc-900 dark:text-white">
                    ${Number(order.totalAmount).toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-sm text-zinc-500">
                    {new Date(order.createdAt).toLocaleDateString('es-MX', {
                      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
