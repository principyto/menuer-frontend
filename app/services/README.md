# `app/services/`

Business logic and external API communication. Pure TypeScript — no React imports.

## What Goes Here

- API call functions (CRUD operations against your backend)
- Data transformation and mapping logic
- Business rules and domain logic
- Third-party service integrations

## What Does NOT Go Here

- React hooks or components — those go in `hooks/` or `components/`
- Low-level HTTP client setup — that goes in `lib/api.ts`
- Validation schemas — those go in `schemas/`
- TypeScript type definitions — those go in `types/`

## Naming Convention

```
{domain}.service.ts
```

Examples: `auth.service.ts`, `menu.service.ts`, `billing.service.ts`, `org.service.ts`

## Example

```ts
// services/auth.service.ts
import { api } from "~/lib/api";
import type { LoginPayload, AuthResponse } from "~/types/auth";

export async function login(payload: LoginPayload): Promise<AuthResponse> {
  return api.post("/auth/login", payload);
}

export async function logout(): Promise<void> {
  return api.post("/auth/logout");
}
```

## How Services Are Consumed

```
Route loader/action  →  service function  →  lib/api.ts  →  Backend
Custom hook          →  service function  →  lib/api.ts  →  Backend
```

Services can be called from loaders, actions, or hooks — but services themselves never import React.

## Rules

1. **No React imports** — services are framework-agnostic.
2. One service file per domain/resource.
3. Services use `lib/api.ts` for HTTP — don't call `fetch` directly.
4. Return typed data — use types from `types/`.
5. Validate responses with schemas from `schemas/` when needed.

## References

- [React — Separating Events from Effects](https://react.dev/learn/separating-events-from-effects) (why logic separation matters)
- [React Router — Data Loading](https://reactrouter.com/start/framework/data-loading) (calling services from loaders)
- [React Router — Actions](https://reactrouter.com/start/framework/actions) (calling services from actions)
