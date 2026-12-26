import { Skeleton } from '~/components/skeleton';

export function MenuEditorSkeleton() {
  return (
    <div className="flex h-[calc(100vh-64px)] flex-col" aria-busy="true">
      {/* Header skeleton */}
      <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <Skeleton className="size-8" />
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-5 w-16" />
        <div className="flex-1" />
        <Skeleton className="h-8 w-20" />
      </div>

      {/* Split pane skeleton */}
      <div className="flex flex-1">
        {/* Left pane */}
        <div className="w-2/5 space-y-3 p-4">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-64" />
          <div className="mt-4 space-y-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 w-full rounded-lg" />
            ))}
          </div>
        </div>

        {/* Right pane */}
        <div className="hidden flex-1 items-center justify-center bg-zinc-100 lg:flex dark:bg-zinc-800/50">
          <Skeleton className="h-[600px] w-[375px] rounded-[40px]" />
        </div>
      </div>
    </div>
  );
}
