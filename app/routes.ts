import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),

  // Auth routes — share the gradient background layout
  layout("layouts/auth-layout.tsx", [
    route("login", "routes/auth/login.tsx"),
    route("register", "routes/auth/register.tsx"),
  ]),

  // Logout — resource route (action only)
  route("logout", "routes/auth/logout.tsx"),

  // Dashboard routes — sidebar layout with auth guard
  layout("layouts/dashboard-layout.tsx", [
    route("dashboard", "routes/dashboard/dashboard.tsx"),
    route("menus", "routes/menus/menus.tsx"),
    route("menus/:menuId", "routes/menus/menu-editor.tsx"),
    route("sections", "routes/sections/sections.tsx"),
    route("products", "routes/products/products.tsx"),
    route("orders", "routes/orders/orders.tsx"),
    route("kitchen", "routes/kitchen/kitchen.tsx"),
    route("bar", "routes/bar/bar.tsx"),
    route("cortes", "routes/cortes/cortes.tsx"),
    route("tables", "routes/tables/tables.tsx"),
    route("reports", "routes/reports/reports.tsx"),
    route("settings", "routes/settings/settings.tsx"),
    route("support", "routes/support/support.tsx"),
    route("changelog", "routes/changelog/changelog.tsx"),
    // Legacy route - keep for backwards compatibility
    route("qr-codes", "routes/qr-codes/qr-codes.tsx"),
  ]),
] satisfies RouteConfig;
