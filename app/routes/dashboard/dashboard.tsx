import { redirect, useLoaderData } from 'react-router';
import { getTokenFromCookie } from '@lib';
import { getOrders, getMenus, getTables } from '@services';
import type { Route } from './+types/dashboard';
import { Heading } from '~/components/catalyst/heading';
import { Divider } from '~/components/catalyst/divider';
import { Badge } from '~/components/catalyst/badge';

export async function loader({ request }: Route.LoaderArgs) {
  const token = getTokenFromCookie(request);
  if (!token) throw redirect('/login');

  const [ordersRes, menusRes, tablesRes] = await Promise.allSettled([
    getOrders(token, 'perPage=5&page=1'),
    getMenus(token),
    getTables(token),
  ]);

  const recentOrders = ordersRes.status === 'fulfilled' && Array.isArray(ordersRes.value.data.data) ? ordersRes.value.data.data : [];
  const totalOrders = ordersRes.status === 'fulfilled' ? (ordersRes.value.data.meta?.total ?? 0) : 0;
  const menus = menusRes.status === 'fulfilled' ? (menusRes.value.data.data ?? []) : [];
  const tables = tablesRes.status === 'fulfilled' ? (tablesRes.value.data ?? []) : [];

  const activeOrders = recentOrders.filter((o) =>
    ['pending', 'confirmed', 'preparing', 'ready'].includes(o.status)
  ).length;

  return { recentOrders, totalOrders, activeOrders, menuCount: menus.length, tableCount: tables.length };
}

const STATUS_LABEL: Record<string, string> = {
  pending: 'Pendiente', confirmed: 'Confirmado', preparing: 'Preparando',
  ready: 'Listo', completed: 'Completado', cancelled: 'Cancelado',
};
const STATUS_COLOR: Record<string, 'yellow' | 'blue' | 'orange' | 'green' | 'zinc' | 'red'> = {
  pending: 'yellow', confirmed: 'blue', preparing: 'orange',
  ready: 'green', completed: 'zinc', cancelled: 'red',
};

export default function DashboardPage() {
  const { recentOrders, totalOrders, activeOrders, menuCount, tableCount } = useLoaderData<typeof loader>();

  const stats = [
    { label: 'Órdenes totales', value: totalOrders, icon: '🧾' },
    { label: 'Órdenes activas', value: activeOrders, icon: '🔥' },
    { label: 'Menús', value: menuCount, icon: '📋' },
    { label: 'Mesas', value: tableCount, icon: '🪑' },
  ];

  return (
    <>
      <Heading>Dashboard</Heading>
      <Divider className="mt-4" />

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
            <div className="text-2xl">{s.icon}</div>
            <div className="mt-2 text-2xl font-bold text-zinc-900 dark:text-white">{s.value}</div>
            <div className="mt-0.5 text-sm text-zinc-500">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="mt-8">
        <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Órdenes recientes</h2>
        {recentOrders.length === 0 ? (
          <p className="mt-4 text-sm text-zinc-500">No hay órdenes recientes</p>
        ) : (
          <div className="mt-3 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700">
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
                {recentOrders.map((order) => (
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
                        day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
