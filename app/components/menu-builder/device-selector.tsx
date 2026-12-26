import clsx from 'clsx';

const DEVICES = [
  { label: 'iPhone', width: 375 },
  { label: 'Pro Max', width: 430 },
  { label: 'iPad', width: 768 },
] as const;

export function DeviceSelector({
  selected,
  onChange,
}: {
  selected: number;
  onChange: (width: number) => void;
}) {
  return (
    <div className="flex gap-1">
      {DEVICES.map((d) => (
        <button
          key={d.width}
          onClick={() => onChange(d.width)}
          className={clsx(
            'rounded-md px-2.5 py-1 text-xs font-medium transition',
            selected === d.width
              ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
              : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          )}
        >
          {d.label}
        </button>
      ))}
    </div>
  );
}
