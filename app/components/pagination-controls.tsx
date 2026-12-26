import { useSearchParams } from 'react-router';
import {
  Pagination,
  PaginationList,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
  PaginationGap,
} from '~/components/catalyst/pagination';
import type { PaginationMeta } from '@appTypes';

export function PaginationControls({ meta }: { meta: PaginationMeta }) {
  const [searchParams] = useSearchParams();

  function pageHref(page: number) {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(page));
    return `?${params.toString()}`;
  }

  if (meta.lastPage <= 1) return null;

  const pages: (number | 'gap')[] = [];
  for (let i = 1; i <= meta.lastPage; i++) {
    if (i === 1 || i === meta.lastPage || Math.abs(i - meta.currentPage) <= 1) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== 'gap') {
      pages.push('gap');
    }
  }

  return (
    <Pagination aria-label="Navegación de páginas">
      <PaginationPrevious href={meta.currentPage > 1 ? pageHref(meta.currentPage - 1) : null}>
        Anterior
      </PaginationPrevious>
      <PaginationList>
        {pages.map((p, i) =>
          p === 'gap' ? (
            <PaginationGap key={`gap-${i}`} />
          ) : (
            <PaginationPage key={p} href={pageHref(p)} current={p === meta.currentPage}>
              {p}
            </PaginationPage>
          ),
        )}
      </PaginationList>
      <PaginationNext href={meta.currentPage < meta.lastPage ? pageHref(meta.currentPage + 1) : null}>
        Siguiente
      </PaginationNext>
    </Pagination>
  );
}