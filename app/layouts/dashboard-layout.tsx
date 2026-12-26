import { Outlet, redirect } from "react-router";
import { SidebarLayout } from "~/components/catalyst/sidebar-layout";
import { AppSidebar } from "~/components/app-sidebar";
import { MobileNavbar } from "~/components/mobile-navbar";
import { getMe } from "@services";
import { getTokenFromCookie } from "@lib";
import type { User } from "@appTypes";
import type { Route } from "./+types/dashboard-layout";

export interface DashboardContext {
  user: User;
  token: string;
}

export async function loader({ request }: Route.LoaderArgs) {
  const token = getTokenFromCookie(request);
  if (!token) throw redirect("/login");

  try {
    const { data: user } = await getMe(token);
    return { user, token };
  } catch {
    // Clear the stale cookie so /login doesn't redirect back here and cause an infinite loop
    throw redirect("/login", {
      headers: {
        "Set-Cookie": "auth_token=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax",
      },
    });
  }
}

export default function DashboardLayout({
  loaderData,
}: Route.ComponentProps) {
  const { user, token } = loaderData;
  const context: DashboardContext = { user, token };

  return (
    <SidebarLayout
      navbar={<MobileNavbar />}
      sidebar={<AppSidebar user={user} />}
      fullWidth
    >
      <Outlet context={context} />
    </SidebarLayout>
  );
}
