import { useResizablePane } from '@hooks';

export function SplitPane({
  left,
  right,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  const { ratio, containerRef, onPointerDown, onPointerMove, onPointerUp, onKeyDown } = useResizablePane();

  return (
    <div
      ref={containerRef}
      className="flex h-full"
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      {/* Left pane */}
      <div
        role="region"
        aria-label="Editor de menú"
        className="overflow-y-auto"
        style={{ width: `${ratio * 100}%` }}
      >
        {left}
      </div>

      {/* Divider */}
      <div
        role="separator"
        aria-orientation="vertical"
        aria-valuenow={Math.round(ratio * 100)}
        aria-valuemin={30}
        aria-valuemax={70}
        tabIndex={0}
        className="hidden w-1.5 cursor-col-resize select-none items-center justify-center bg-zinc-200 transition-colors hover:bg-zinc-300 active:bg-zinc-400 dark:bg-zinc-700 dark:hover:bg-zinc-600 lg:flex"
        onPointerDown={onPointerDown}
        onKeyDown={onKeyDown}
      >
        <div className="h-8 w-0.5 rounded-full bg-zinc-400 dark:bg-zinc-500" />
      </div>

      {/* Right pane */}
      <div
        role="complementary"
        aria-label="Vista previa"
        className="hidden flex-1 overflow-y-auto lg:block"
      >
        {right}
      </div>
    </div>
  );
}
