import { describe, it, expect, vi, beforeEach } from "vitest";
/* eslint-disable @typescript-eslint/no-explicit-any */

vi.mock("@guards/auth.guard", () => ({
  requireGuest: vi.fn(),
}));
vi.mock("@services", () => ({
  login: vi.fn(),
}));

import { loader, action } from "../login";
import { requireGuest } from "@guards/auth.guard";
import { login } from "@services";
import { ApiError } from "@lib";

const mockedRequireGuest = vi.mocked(requireGuest);
const mockedLogin = vi.mocked(login);

function formRequest(data: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(data)) fd.append(k, v);
  return new Request("http://localhost/login", { method: "POST", body: fd });
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("loader", () => {
  it("calls requireGuest with request", async () => {
    const req = new Request("http://localhost/login");
    await loader({ request: req } as any);
    expect(mockedRequireGuest).toHaveBeenCalledWith(req);
  });

  it("returns null when guest", async () => {
    const result = await loader({
      request: new Request("http://localhost/login"),
    } as any);
    expect(result).toBeNull();
  });
});

describe("action", () => {
  it("returns validation errors for invalid email", async () => {
    const req = formRequest({ email: "bad", password: "x" });
    const result = await action({ request: req } as any);
    expect(result).toHaveProperty("errors.email");
  });

  it("returns validation errors for empty password", async () => {
    const req = formRequest({ email: "a@b.com", password: "" });
    const result = await action({ request: req } as any);
    expect(result).toHaveProperty("errors.password");
  });

  it("redirects to /dashboard on success with Set-Cookie", async () => {
    mockedLogin.mockResolvedValue({
      type: "bearer",
      token: "jwt123",
      expiresAt: null,
    });
    const req = formRequest({ email: "a@b.com", password: "pass123" });
    const result = (await action({ request: req } as any)) as Response;
    expect(result).toBeInstanceOf(Response);
    expect(result.status).toBe(302);
    expect(result.headers.get("Location")).toBe("/dashboard");
    expect(result.headers.get("Set-Cookie")).toContain("auth_token=jwt123");
  });

  it("returns form error on ApiError", async () => {
    mockedLogin.mockRejectedValue(new ApiError(401, ["Invalid credentials"]));
    const req = formRequest({ email: "a@b.com", password: "wrong" });
    const result = await action({ request: req } as any);
    expect(result).toEqual({
      errors: { form: "Invalid credentials" },
    });
  });

  it("returns generic error on unknown failure", async () => {
    mockedLogin.mockRejectedValue(new Error("network"));
    const req = formRequest({ email: "a@b.com", password: "pass123" });
    const result = await action({ request: req } as any);
    expect(result).toEqual({
      errors: { form: "Ocurrió un error inesperado" },
    });
  });

  it("returns validation errors for missing fields", async () => {
    const req = formRequest({});
    const result = await action({ request: req } as any);
    expect(result).toHaveProperty("errors");
  });
});
