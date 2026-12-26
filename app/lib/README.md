# `app/lib/`

Low-level utilities, helpers, and infrastructure code. No business logic, no React.

## What Goes Here

- HTTP client / fetch wrapper (`api.ts`)
- Generic utility functions (`utils.ts`) — `cn()`, `formatDate()`, `slugify()`
- App-wide constants (`constants.ts`)
- Third-party library wrappers or adapters

## What Does NOT Go Here

- Business logic or API calls — those go in `services/`
- React hooks — those go in `hooks/`
- Configuration / env vars — those go in `config/`
- Type definitions — those go in `types/`

## Naming Convention

```
{purpose}.ts
```

Examples: `api.ts`, `utils.ts`, `constants.ts`, `storage.ts`

## Example

```ts
// lib/api.ts
const BASE_URL = import.meta.env.VITE_API_URL;

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: "POST", body: JSON.stringify(body) }),
};
```

## Rules

1. **No React imports** — everything here is framework-agnostic.
2. **No business logic** — `lib/` is plumbing, `services/` is logic.
3. Keep functions pure and testable.
4. This is the lowest layer — it should not import from `services/`, `hooks/`, or `components/`.

## References

- [TypeScript — Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
- [MDN — Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
