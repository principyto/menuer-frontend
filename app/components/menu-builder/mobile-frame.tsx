export function MobileFrame({
  children,
  width = 375,
}: {
  children: React.ReactNode;
  width?: number;
}) {
  return (
    <div className="flex h-full items-start justify-center bg-zinc-200/60 p-6 dark:bg-zinc-800/50">
      <div
        className="relative mx-auto"
        style={{ width, maxWidth: '100%' }}
      >
        {/* Phone body */}
        <div
          className="rounded-[40px] bg-zinc-900 p-3"
          style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.05) inset' }}
        >
          {/* Notch */}
          <div className="absolute top-3 left-1/2 z-10 -translate-x-1/2">
            <div className="flex h-7 w-[130px] items-center justify-center rounded-b-2xl bg-zinc-900 pt-2">
              <div className="size-2.5 rounded-full bg-zinc-700" />
            </div>
          </div>

          {/* Screen */}
          <div className="relative overflow-hidden rounded-[28px] bg-white" style={{ height: 680 }}>
            {/* Status bar */}
            <div className="flex items-center justify-between px-6 pt-3 pb-1">
              <span className="text-xs font-semibold text-zinc-900">9:41</span>
              <div className="flex items-center gap-1">
                <div className="flex gap-0.5">
                  {[8, 10, 12, 14].map((h) => (
                    <div key={h} className="w-0.5 rounded-full bg-zinc-900" style={{ height: h }} />
                  ))}
                </div>
                <div className="ml-1 h-2.5 w-5 rounded-sm bg-zinc-900" />
              </div>
            </div>

            {/* Content */}
            <div className="h-[calc(100%-40px)] overflow-y-auto">
              {children}
            </div>

            {/* Home indicator */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
              <div className="h-1 w-28 rounded-full bg-zinc-300" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
