import clsx from 'clsx';
import { Badge } from '~/components/catalyst/badge';
import { Checkbox, CheckboxField } from '~/components/catalyst/checkbox';
import { Label } from '~/components/catalyst/fieldset';
import type { ItemTag } from '@appTypes';

const TAG_CONFIG: { value: ItemTag; label: string; color: 'green' | 'emerald' | 'amber' | 'sky' | 'orange' | 'red' | 'purple' | 'indigo' }[] = [
  { value: 'vegetarian', label: 'Vegetariano', color: 'green' },
  { value: 'vegan', label: 'Vegano', color: 'emerald' },
  { value: 'gluten-free', label: 'Sin gluten', color: 'amber' },
  { value: 'dairy-free', label: 'Sin lácteos', color: 'sky' },
  { value: 'contains-nuts', label: 'Contiene nueces', color: 'orange' },
  { value: 'spicy', label: 'Picante', color: 'red' },
  { value: 'halal', label: 'Halal', color: 'purple' },
  { value: 'kosher', label: 'Kosher', color: 'indigo' },
];

export { TAG_CONFIG };

export function TagSelector({
  selected,
  onChange,
}: {
  selected: ItemTag[];
  onChange: (tags: ItemTag[]) => void;
}) {
  const toggle = (tag: ItemTag) => {
    onChange(selected.includes(tag) ? selected.filter((t) => t !== tag) : [...selected, tag]);
  };

  return (
    <fieldset>
      <legend className="text-sm font-medium text-zinc-900 dark:text-white">Etiquetas</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {TAG_CONFIG.map((tag) => (
          <button
            key={tag.value}
            type="button"
            onClick={() => toggle(tag.value)}
            className={clsx(
              'rounded-full border px-2.5 py-1 text-xs font-medium transition',
              selected.includes(tag.value)
                ? 'border-transparent bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                : 'border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400'
            )}
          >
            {tag.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
