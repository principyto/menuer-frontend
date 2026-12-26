import { redirect, useLoaderData } from 'react-router';
import { getTokenFromCookie } from '@lib';
import { getCortes } from '@services';
import type { CorteDeCaja } from '@appTypes';
import type { Route } from './+types/cortes';
import { Heading, Subheading } from '~/components/catalyst/heading';
import { Divider } from '~/components/catalyst/divider';

export async function loader({ request }: Route.LoaderArgs) {
  const token = getTokenFromCookie(request);
  if (!token) throw redirect('/login');
  try {
    const res = await getCortes(token);
    const cortes: CorteDeCaja[] = res.data.data ?? [];
    const meta = res.data.meta;
    return { cortes, meta };
  } catch {
    return { cortes: [] as CorteDeCaja[], meta: null };
  }
}

export default function CortesPage() {
  const { cortes, meta } = useLoaderData<typeof loader>();

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <Heading>Cortes de Caja</Heading>
          <Subheading className="mt-1">
            {meta ? `${meta.total} cortes en total` : 'Historial de cortes'}
          </Subheading>
        </div>
      </div>

      <Divider className="mt-4" />

      {cortes.length === 0 ? (
        <div className="mt-12 flex flex-col items-center text-center">
          <p className="text-sm text-zinc-500">No hay cortes de caja registrados</p>
        </div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700">
          <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-700">
            <thead className="bg-zinc-50 dark:bg-zinc-800">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Fecha</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Turno</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Órdenes</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Ingresos</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Efectivo</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Tarjeta</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide">Diferencia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 bg-white dark:bg-zinc-900">
              {cortes.map((corte: CorteDeCaja) => (
                <tr key={corte.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                  <td className="px-4 py-3 text-sm text-zinc-900 dark:text-white font-medium">
                    {new Date(corte.date).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-4 py-3 text-sm text-zinc-500 capitalize">{corte.shift ?? '—'}</td>
                  <td className="px-4 py-3 text-sm text-zinc-900 dark:text-white">{corte.totalOrders}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-zinc-900 dark:text-white">
                    ${Number(corte.expectedRevenue).toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-sm text-zinc-500">${Number(corte.cashTotal).toFixed(2)}</td>
                  <td className="px-4 py-3 text-sm text-zinc-500">${Number(corte.cardTotal).toFixed(2)}</td>
                  <td className={`px-4 py-3 text-sm font-medium ${Number(corte.discrepancy) === 0 ? 'text-zinc-400' : Number(corte.discrepancy) > 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {Number(corte.discrepancy) === 0 ? '—' : `${Number(corte.discrepancy) > 0 ? '+' : ''}$${Number(corte.discrepancy).toFixed(2)}`}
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
