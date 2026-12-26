# `app/hooks/`

Custom React hooks that encapsulate reusable stateful or side-effect logic.

## What Goes Here

- Hooks that use React APIs (`useState`, `useEffect`, `useContext`, `useRef`, etc.)
- Hooks that wrap services for component consumption
- Hooks that abstract common UI patterns (debounce, media queries, intersection observer)

## What Does NOT Go Here

- Business logic or API calls — those go in `services/`
- Pure utility functions — those go in `lib/`
- React context definitions — those go in `context/`

## Naming Convention

```
use-{name}.ts
```

Always prefix with `use` — this is a React requirement, not a suggestion.

Examples: `use-auth.ts`, `use-debounce.ts`, `use-media-query.ts`

## Example

```ts
// hooks/use-debounce.ts
import { useState, useEffect } from "react";

export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
```

## Rules

1. **Must** start with `use` — React enforces this for hook detection.
2. **Must** follow the [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks): call at the top level, never inside conditions or loops.
3. Hooks consume services — services never import hooks.
4. Keep hooks focused — one hook, one concern.

## References

- [React — Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [React — Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)
- [React — Built-in Hooks Reference](https://react.dev/reference/react/hooks)
