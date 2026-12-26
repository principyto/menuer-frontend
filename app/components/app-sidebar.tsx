import { useLocation, useSubmit } from "react-router";
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SidebarLabel,
  SidebarSection,
  SidebarSpacer,
} from "~/components/catalyst/sidebar";
import {
  HomeIcon,
  MenusIcon,
  SectionsIcon,
  ProductsIcon,
  OrdersIcon,
  KitchenIcon,
  BarIcon,
  CashRegisterIcon,
  TablesIcon,
  ReportsIcon,
  SettingsIcon,
  SearchIcon,
  NotificationsIcon,
  MenuifyLogoIcon,
  SupportIcon,
  SparklesIcon,
} from "./icons";
import { UserProfileWidget } from "./user-profile-widget";
import { canAccess } from "@guards";
import type { User } from "@appTypes";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  feature: string;
}

const mainNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: HomeIcon, feature: "dashboard" },
  { label: "Menús", href: "/menus", icon: MenusIcon, feature: "menus" },
  { label: "Secciones", href: "/sections", icon: SectionsIcon, feature: "sections" },
  { label: "Productos", href: "/products", icon: ProductsIcon, feature: "products" },
  { label: "Pedidos", href: "/orders", icon: OrdersIcon, feature: "orders" },
  { label: "Cocina (KDS)", href: "/kitchen", icon: KitchenIcon, feature: "kitchen" },
  { label: "Bar (BDS)", href: "/bar", icon: BarIcon, feature: "bar" },
  { label: "Cortes de Caja", href: "/cortes", icon: CashRegisterIcon, feature: "cortes" },
  { label: "Mesas", href: "/tables", icon: TablesIcon, feature: "tables" },
  { label: "Reportes", href: "/reports", icon: ReportsIcon, feature: "reports" },
  { label: "Configuración", href: "/settings", icon: SettingsIcon, feature: "settings" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname.startsWith(href);
}

function getInitials(name: string | null): string {
  if (!name) return "??";
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function AppSidebar({ user }: { user: User }) {
  const location = useLocation();
  const submit = useSubmit();

  return (
    <Sidebar className="dark bg-zinc-950">
      <SidebarHeader>
        <SidebarItem href="/dashboard">
          <MenuifyLogoIcon />
          <SidebarLabel className="text-base font-semibold">
            Menuify
          </SidebarLabel>
        </SidebarItem>
        <SidebarSection>
          <SidebarItem>
            <SearchIcon />
            <SidebarLabel>Buscar</SidebarLabel>
          </SidebarItem>
          <SidebarItem>
            <NotificationsIcon />
            <SidebarLabel>Notificaciones</SidebarLabel>
          </SidebarItem>
        </SidebarSection>
      </SidebarHeader>

      <SidebarBody>
        <SidebarSection>
          {mainNavItems
            .filter((item) => canAccess(user.role, item.feature))
            .map((item) => (
              <SidebarItem
                key={item.href}
                href={item.href}
                current={isActive(location.pathname, item.href)}
              >
                <item.icon />
                <SidebarLabel>{item.label}</SidebarLabel>
              </SidebarItem>
            ))}
        </SidebarSection>

        <SidebarSpacer />
      </SidebarBody>

      <SidebarFooter>
        <SidebarSection>
          {canAccess(user.role, "support") && (
            <SidebarItem href="/support">
              <SupportIcon />
              <SidebarLabel>Soporte</SidebarLabel>
            </SidebarItem>
          )}
          {canAccess(user.role, "changelog") && (
            <SidebarItem href="/changelog">
              <SparklesIcon />
              <SidebarLabel>Novedades</SidebarLabel>
            </SidebarItem>
          )}
        </SidebarSection>
        <SidebarSection>
          <UserProfileWidget
            name={user.fullName ?? user.email}
            email={user.email}
            initials={getInitials(user.fullName)}
            onLogout={() => submit(null, { method: "post", action: "/logout" })}
          />
        </SidebarSection>
      </SidebarFooter>
    </Sidebar>
  );
}
