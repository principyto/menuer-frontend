import { Link } from '~/components/catalyst/link';

export function EditorBreadcrumb({ menuName }: { menuName: string }) {
  return (
    <nav aria-label="Breadcrumb" className="px-4 pt-3 pb-1">
      <ol className="flex items-center gap-1 text-xs text-zinc-400">
        <li><Link href="/menus" className="hover:text-zinc-600 dark:hover:text-zinc-300">Menús</Link></li>
        <li aria-hidden>›</li>
        <li className="truncate text-zinc-600 dark:text-zinc-300">{menuName}</li>
      </ol>
    </nav>
  );
}
