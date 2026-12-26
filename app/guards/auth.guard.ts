import { redirect } from "react-router";
import { getTokenFromCookie } from "@lib";

export async function requireGuest(request: Request) {
  const token = getTokenFromCookie(request);
  if (token) throw redirect("/dashboard");
}

export async function requireAuth(request: Request) {
  const token = getTokenFromCookie(request);
  if (!token) throw redirect("/login");
  return token;
}
