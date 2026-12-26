# `app/guards/`

Route protection helpers used inside loaders and actions to enforce access control.

## What Goes Here

- Authentication checks (`requireAuth`)
- Role/permission checks (`requireRole`, `requirePermission`)
- Subscription/plan checks (`requirePlan`)
- Any reusable precondition that redirects or throws if not met

## What Does NOT Go Here

- UI components for unauthorized states — those go in `components/` or `routes/`
- Auth business logic (login, register) — those go in `services/`
- Session/token management — that goes in `lib/` or `services/`

## Naming Convention

```
require-{condition}.ts
```

Examples: `require-auth.ts`, `require-role.ts`, `require-plan.ts`

## Example

```ts
// guards/require-auth.ts
import { redirect } from "react-router";
import { getUser } from "~/services/auth.service";

export async function requireAuth(request: Request) {
  const user = await getUser(request);
  if (!user) throw redirect("/login");
  return user;
}
```

## Usage in a Loader

```tsx
import { requireAuth } from "~/guards/require-auth";

export async function loader({ request }: Route.LoaderArgs) {
  const user = await requireAuth(request);
  return { user };
}
```

## Rules

1. Guards **throw** redirects or error responses — they don't return booleans.
2. Keep guards small — one check per function. Compose them in loaders.
3. Guards call services — they don't implement auth logic themselves.
4. Use in loaders/actions only — not in components (use hooks for client-side checks).

## References

- [React Router — Data Loading](https://reactrouter.com/start/framework/data-loading) (loader-based redirects)
- [React Router — Redirects](https://reactrouter.com/start/framework/navigating#redirect)
- [LogRocket — Authentication with React Router v7](https://blog.logrocket.com/complete-guide-authentication-with-react-router-v6/) (loader guard pattern)
