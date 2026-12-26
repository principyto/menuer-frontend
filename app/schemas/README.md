# `app/schemas/`

Validation schemas using Zod. Shared between forms, loaders, actions, and services.

## What Goes Here

- Zod schemas for form validation
- Zod schemas for API response parsing
- Shared/common schemas (email, pagination, IDs)
- Inferred TypeScript types from schemas (when the schema is the source of truth)

## What Does NOT Go Here

- Standalone TypeScript types not tied to validation — those go in `types/`
- Business logic — those go in `services/`
- Form components — those go in `components/`

## Naming Convention

```
{domain}.schema.ts
```

Examples: `auth.schema.ts`, `menu.schema.ts`, `common.schema.ts`

## Example

```ts
// schemas/auth.schema.ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type LoginPayload = z.infer<typeof loginSchema>;
```

## Usage in a Route Action

```tsx
import { loginSchema } from "~/schemas/auth.schema";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const result = loginSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors };
  }

  return await authService.login(result.data);
}
```

## Rules

1. Define the schema once, infer the type with `z.infer<>` — don't duplicate types manually.
2. Use `.safeParse()` for user input (returns errors), `.parse()` for trusted data (throws).
3. Keep schemas close to the domain they validate.
4. Common patterns (email, phone, pagination) go in `common.schema.ts`.

## References

- [Zod — Official Documentation](https://zod.dev)
- [Zod — Basic Usage](https://zod.dev/?id=basic-usage)
- [React Router — Actions](https://reactrouter.com/start/framework/actions) (validating form data)
