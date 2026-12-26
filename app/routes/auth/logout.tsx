import { redirect } from "react-router";
import { logout } from "@services";
import type { Route } from "./+types/logout";

export async function action({ request }: Route.ActionArgs) {
  const cookie = request.headers.get("Cookie") ?? "";
  const match = cookie.match(/(?:^|; )auth_token=([^;]*)/);
  const token = match ? decodeURIComponent(match[1]) : null;

  if (token) {
    try {
      await logout(token);
    } catch {
      // Token may already be invalid — continue with cookie clear
    }
  }

  return redirect("/login", {
    headers: {
      "Set-Cookie":
        "auth_token=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax",
    },
  });
}
