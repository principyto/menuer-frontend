import { env } from "@config";

export class ApiError extends Error {
  constructor(
    public status: number,
    public errors: string[],
    public code?: string,
  ) {
    super(errors.join(", "));
  }
}

function authHeaders(token?: string): Record<string, string> {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(
  path: string,
  options?: RequestInit,
  token?: string,
): Promise<T> {
  const res = await fetch(`${env.apiUrl}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(token),
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new ApiError(
      res.status,
      (body.errors ?? [res.statusText]).map((e: unknown) =>
        typeof e === "string"
          ? e
          : (e as { message?: string }).message ?? res.statusText,
      ),
      body.errors?.[0]?.code,
    );
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export function get<T>(path: string, token?: string, opts?: RequestInit) {
  return request<T>(path, { ...opts, method: "GET" }, token);
}

export function post<T>(
  path: string,
  body: unknown,
  token?: string,
  opts?: RequestInit,
) {
  return request<T>(
    path,
    { ...opts, method: "POST", body: JSON.stringify(body) },
    token,
  );
}

export function put<T>(
  path: string,
  body: unknown,
  token?: string,
  opts?: RequestInit,
) {
  return request<T>(
    path,
    { ...opts, method: "PUT", body: JSON.stringify(body) },
    token,
  );
}

export function patch<T>(
  path: string,
  body: unknown,
  token?: string,
  opts?: RequestInit,
) {
  return request<T>(
    path,
    { ...opts, method: "PATCH", body: JSON.stringify(body) },
    token,
  );
}

export function del<T>(path: string, token?: string, opts?: RequestInit) {
  return request<T>(path, { ...opts, method: "DELETE" }, token);
}
