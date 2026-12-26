# `app/routes/`

Page-level route modules. Each file here corresponds to a URL in the app.

## What Goes Here

- Route modules that export a default component (the page)
- Optional `loader` / `action` exports for data loading and mutations
- Optional `meta`, `links`, `headers` exports for per-page metadata

## What Does NOT Go Here

- Layout wrappers (those go in `layouts/`)
- Shared UI components (those go in `components/`)
- Business logic (those go in `services/`)

## Folder Structure

Group route files by domain, mirroring the URL structure:

```
routes/
├── home.tsx              # /
├── auth/
│   ├── login.tsx         # /login
│   ├── register.tsx      # /register
│   └── forgot-password.tsx
├── dashboard/
│   ├── home.tsx          # /dashboard
│   ├── settings.tsx      # /dashboard/settings
│   └── billing.tsx       # /dashboard/billing
└── marketing/
    ├── pricing.tsx       # /pricing
    └── about.tsx         # /about
```

## Naming Convention

```
{page-name}.tsx
```

Use kebab-case for filenames. Group related routes in subfolders matching the domain.

## Route Module Exports

```tsx
// Loader — runs before render, fetches data
export async function loader({ request, params }: Route.LoaderArgs) {
  return { data };
}

// Action — handles form submissions / mutations
export async function action({ request }: Route.ActionArgs) {
  return { result };
}

// Component — the page UI
export default function Page({ loaderData }: Route.ComponentProps) {
  return <div>{/* page content */}</div>;
}
```

## Rules

1. All routes **must** be registered in `app/routes.ts` — files here are not auto-discovered.
2. Keep route components focused on rendering — move data fetching logic to `services/`, validation to `schemas/`.
3. One route module = one URL. Don't export multiple pages from a single file.

## References

- [React Router — Routing](https://reactrouter.com/start/framework/routing)
- [React Router — Route Module](https://reactrouter.com/start/framework/route-module)
- [React Router — Data Loading](https://reactrouter.com/start/framework/data-loading)
- [React Router — Actions](https://reactrouter.com/start/framework/actions)
