# `app/context/`

React context providers for cross-cutting concerns that need to be shared across the component tree.

## What Goes Here

- Theme provider (light/dark mode)
- Toast/notification provider
- Any global UI state that many components need to read

## What Does NOT Go Here

- Auth state — prefer React Router loaders + `<Outlet context>` instead
- Server data — use loaders, not context, for data from your API
- State that only 1-2 components need — use local `useState` instead

## When to Use Context

Use context **only** for:
- Data that changes **infrequently** (theme, locale)
- Data needed by **many components** at different tree depths
- UI-only state that doesn't come from the server

**Don't use context** for:
- Frequently changing data (causes re-renders of all consumers)
- Data that can be passed via props through 1-2 levels
- Server state (use loaders)

## Naming Convention

```
{purpose}-provider.tsx
```

Examples: `theme-provider.tsx`, `toast-provider.tsx`

## Example

```tsx
// context/theme-provider.tsx
import { createContext, useContext, useState, type ReactNode } from "react";

type Theme = "light" | "dark";
type ThemeContext = { theme: Theme; toggle: () => void };

const ThemeCtx = createContext<ThemeContext | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <ThemeCtx.Provider value={{ theme, toggle }}>
      {children}
    </ThemeCtx.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
```

## Rules

1. Always provide a custom hook (`useTheme`, `useToast`) — never export the raw context.
2. Throw an error in the hook if used outside the provider — fail fast.
3. Keep context values minimal — don't stuff everything into one provider.
4. Prefer React Router's `<Outlet context>` for route-scoped shared data over global context.

## References

- [React — Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context)
- [React — useContext](https://react.dev/reference/react/useContext)
- [React — Scaling Up with Reducer and Context](https://react.dev/learn/scaling-up-with-reducer-and-context)
