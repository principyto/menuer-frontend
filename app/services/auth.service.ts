import { get, post, put } from "@lib";
import type { AccessToken, User } from "@appTypes";

export function getToken(): string | null {
  if (typeof document !== "undefined") {
    const match = document.cookie.match(/(?:^|; )auth_token=([^;]*)/);
    if (match) return decodeURIComponent(match[1]);
  }
  return null;
}

export function setToken(token: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `auth_token=${encodeURIComponent(token)}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
}

export function removeToken(): void {
  if (typeof document === "undefined") return;
  document.cookie = "auth_token=; path=/; max-age=0";
}

export async function login(
  email: string,
  password: string,
): Promise<AccessToken> {
  const { data } = await post<{ data: AccessToken }>("/login", { email, password });
  setToken(data.token);
  return data;
}

export async function register(
  name: string,
  email: string,
  password: string,
): Promise<{ user: User; token: string }> {
  const { data } = await post<{ data: { user: User; token: string } }>("/register", { fullName: name, email, password });
  setToken(data.token);
  return data;
}

export async function logout(token: string): Promise<void> {
  await post("/logout", {}, token);
  removeToken();
}

export async function getMe(
  token: string,
): Promise<{ data: User }> {
  return get<{ data: User }>("/me", token);
}

export async function updateProfile(token: string, fullName: string): Promise<User> {
  const { data } = await put<{ data: User }>("/me", { fullName }, token);
  return data;
}

export async function changePassword(
  token: string,
  currentPassword: string,
  newPassword: string
): Promise<{ message: string; token: string }> {
  const { data } = await post<{ data: { message: string; token: string } }>(
    "/change-password",
    { currentPassword, newPassword },
    token
  );
  setToken(data.token);
  return data;
}

export async function forgotPassword(email: string): Promise<{ message: string }> {
  const { data } = await post<{ data: { message: string } }>("/forgot-password", { email });
  return data;
}

export async function resetPassword(token: string, password: string): Promise<{ message: string }> {
  const { data } = await post<{ data: { message: string } }>("/reset-password", { token, password });
  return data;
}
