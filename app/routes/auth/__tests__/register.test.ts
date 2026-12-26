import { describe, it, expect, vi, beforeEach } from "vitest";
/* eslint-disable @typescript-eslint/no-explicit-any */

vi.mock("@guards/auth.guard", () => ({
  requireGuest: vi.fn(),
}));
vi.mock("@services", () => ({
  register: vi.fn(),
}));

import { loader, action } from "../register";
import { requireGuest } from "@guards/auth.guard";
import { register } from "@services";
import { ApiError } from "@lib";

const mockedRequireGuest = vi.mocked(requireGuest);
const mockedRegister = vi.mocked(register);

function formRequest(data: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(data)) fd.append(k, v);
  return new Request("http://localhost/register", { method: "POST", body: fd });
}

const validData = {
  name: "Jorge",
  email: "a@b.com",
  password: "12345678",
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe("loader", () => {
  it("calls requireGuest with request", async () => {
    const req = new Request("http://localhost/register");
    await loader({ request: req } as any);
    expect(mockedRequireGuest).toHaveBeenCalledWith(req);
  });

  it("returns null when guest", async () => {
    const result = await loader({
      request: new Request("http://localhost/register"),
    } as any);
    expect(result).toBeNull();
  });
});

describe("action", () => {
  it("returns validation errors for empty name", async () => {
    const req = formRequest({ ...validData, name: "" });
    const result = await action({ request: req } as any);
    expect(result).toHaveProperty("errors.name");
  });

  it("returns validation errors for invalid email", async () => {
    const req = formRequest({ ...validData, email: "bad" });
    const result = await action({ request: req } as any);
    expect(result).toHaveProperty("errors.email");
  });

  it("returns validation errors for short password", async () => {
    const req = formRequest({ ...validData, password: "123" });
    const result = await action({ request: req } as any);
    expect(result).toHaveProperty("errors.password");
  });

  it("redirects to /login on success", async () => {
    mockedRegister.mockResolvedValue({ user: { id: '1', email: 'test@test.com', fullName: 'Test', role: 'owner', restaurantId: null, createdAt: '', updatedAt: null }, token: 'token123' });
    const req = formRequest(validData);
    const result = (await action({ request: req } as any)) as Response;
    expect(result).toBeInstanceOf(Response);
    expect(result.status).toBe(302);
    expect(result.headers.get("Location")).toBe("/login");
  });

  it("returns form error on ApiError", async () => {
    mockedRegister.mockRejectedValue(
      new ApiError(422, ["Email already taken"]),
    );
    const req = formRequest(validData);
    const result = await action({ request: req } as any);
    expect(result).toEqual({
      errors: { form: "Email already taken" },
    });
  });

  it("returns generic error on unknown failure", async () => {
    mockedRegister.mockRejectedValue(new Error("network"));
    const req = formRequest(validData);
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
