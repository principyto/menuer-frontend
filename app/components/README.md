# `app/components/`

Shared, reusable UI components used across multiple routes and layouts.

## What Goes Here

- Presentational components: buttons, inputs, cards, modals, dropdowns
- Composite components: sidebar, topbar, user-menu, data-table
- Components used in **2 or more** places in the app

## What Does NOT Go Here

- Page components (those go in `routes/`)
- Layout wrappers (those go in `layouts/`)
- Components used in only one route — colocate those with the route instead

## Folder Structure

```
components/
├── ui/                   # Design system primitives
│   ├── button.tsx
│   ├── input.tsx
│   ├── card.tsx
│   └── modal.tsx
├── sidebar.tsx           # App-specific composite components
├── topbar.tsx
└── user-menu.tsx
```

Use `ui/` for low-level primitives. Place higher-level composed components at the root of `components/`.

## Naming Convention

```
{component-name}.tsx      # kebab-case filename
```

Export the component as a named export matching PascalCase:

```tsx
// components/ui/button.tsx
export function Button({ children, ...props }: ButtonProps) {
  return <button {...props}>{children}</button>;
}
```

## Rules

1. Components here should be **generic and reusable** — no route-specific logic.
2. Accept data via props — don't fetch data inside shared components.
3. Keep components small and focused — one component, one responsibility.
4. Use the `children` prop for composition over configuration.

## References

- [React — Your First Component](https://react.dev/learn/your-first-component)
- [React — Passing Props](https://react.dev/learn/passing-props-to-a-component)
- [React — Composition vs Inheritance](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children)
- [React — Keeping Components Pure](https://react.dev/learn/keeping-components-pure)
