# `app/config/`

App-level configuration: environment variables, feature flags, and static definitions.

## What Goes Here

- Typed environment variable access (`env.ts`)
- Feature flags and toggles
- SaaS plan tier definitions
- Static configuration objects (API endpoints, OAuth providers, etc.)

## What Does NOT Go Here

- Runtime state — that goes in `context/` or component state
- Utility functions — those go in `lib/`
- Secrets — never commit secrets; use environment variables

## Naming Convention

```
{purpose}.ts
```

Examples: `env.ts`, `plans.ts`, `features.ts`

## Example

```ts
// config/env.ts
export const env = {
  API_URL: import.meta.env.VITE_API_URL as string,
  APP_NAME: import.meta.env.VITE_APP_NAME as string,
  IS_PRODUCTION: import.meta.env.PROD,
} as const;
```

```ts
// config/plans.ts
export const plans = [
  { id: "free", name: "Free", maxMenus: 1, price: 0 },
  { id: "pro", name: "Pro", maxMenus: 10, price: 29 },
  { id: "enterprise", name: "Enterprise", maxMenus: Infinity, price: 99 },
] as const;
```

## Rules

1. **Never hardcode secrets** — use `import.meta.env` and `.env` files.
2. Centralize all env access here — other files import from `config/env.ts`, not `import.meta.env` directly.
3. Use `as const` for static definitions to get literal types.
4. This folder is read-only data — no side effects, no async.

## References

- [Vite — Env Variables and Modes](https://vite.dev/guide/env-and-mode)
- [TypeScript — const Assertions](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#const-assertions)
