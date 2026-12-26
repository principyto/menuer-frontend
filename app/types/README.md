# `app/types/`

Shared TypeScript type definitions and interfaces used across the app.

## What Goes Here

- Domain entity types (`User`, `Org`, `Menu`, `MenuItem`)
- API request/response types
- Shared utility types
- Enums and union types for domain concepts

## What Does NOT Go Here

- Types inferred from Zod schemas — keep those in `schemas/` with `z.infer<>`
- Component prop types — colocate those with the component
- Route-specific types — React Router auto-generates those in `+types/`

## Naming Convention

```
{domain}.ts
```

Examples: `user.ts`, `org.ts`, `menu.ts`, `api.ts`

## Example

```ts
// types/user.ts
export type User = {
  id: string;
  email: string;
  name: string;
  role: "owner" | "admin" | "member";
  orgId: string;
};
```

```ts
// types/api.ts
export type ApiResponse<T> = {
  data: T;
  message: string;
};

export type PaginatedResponse<T> = ApiResponse<T[]> & {
  total: number;
  page: number;
  pageSize: number;
};
```

## Rules

1. Use `type` over `interface` for consistency (unless you need declaration merging).
2. Don't duplicate types that Zod schemas already define — use `z.infer<>` in `schemas/` instead.
3. One file per domain — don't put everything in a single `index.ts`.
4. Export types individually — avoid barrel files with `export *`.

## References

- [TypeScript — Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [TypeScript — Type vs Interface](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces)
- [React — TypeScript](https://react.dev/learn/typescript)
