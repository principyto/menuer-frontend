# `app/layouts/`

Pathless layout components that wrap groups of routes with shared UI structure.

## What Goes Here

- Components that render `<Outlet />` to display child routes
- Structural wrappers: sidebars, topbars, footers, centered containers
- Layout-level data loading via `loader` (e.g., fetching the current user)

## What Does NOT Go Here

- Page components (those go in `routes/`)
- Reusable UI components (those go in `components/`)
- Business logic or API calls (those go in `services/`)

## Naming Convention

```
{purpose}-layout.tsx
```

Examples: `auth-layout.tsx`, `dashboard-layout.tsx`, `marketing-layout.tsx`

## How It Works

Layouts are wired in `app/routes.ts` using `layout()` (pathless) or `route()` (with URL segment):

```ts
// Pathless — no URL segment added
layout("./layouts/auth-layout.tsx", [
  route("login", "./routes/auth/login.tsx"),
]);

// With URL segment
route("dashboard", "./layouts/dashboard-layout.tsx", [
  index("./routes/dashboard/home.tsx"),
]);
```

## Minimal Example

```tsx
import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow">
        <Outlet />
      </div>
    </div>
  );
}
```

## Rules

1. Every layout **must** render `<Outlet />` — without it, child routes won't appear.
2. Keep layouts thin — delegate complex UI to `components/`.
3. Use `<Outlet context={...} />` to pass shared data to children when needed.

## References

- [React Router — Route Configuration](https://reactrouter.com/start/framework/routing)
- [React Router — Layout Routes](https://reactrouter.com/start/framework/routing#layout-routes)
- [React — Composing Components](https://react.dev/learn/your-first-component#composing-components)
