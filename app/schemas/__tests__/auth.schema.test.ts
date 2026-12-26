import { describe, it, expect } from "vitest";
import {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@schemas/auth.schema";

describe("loginSchema", () => {
  it("passes with valid email and password", () => {
    const result = loginSchema.safeParse({ email: "a@b.com", password: "x" });
    expect(result.success).toBe(true);
  });

  it("fails with invalid email", () => {
    const result = loginSchema.safeParse({ email: "bad", password: "x" });
    expect(result.success).toBe(false);
    expect(result.error!.flatten().fieldErrors.email?.[0]).toBe(
      "Correo electrónico inválido",
    );
  });

  it("fails with empty password", () => {
    const result = loginSchema.safeParse({ email: "a@b.com", password: "" });
    expect(result.success).toBe(false);
    expect(result.error!.flatten().fieldErrors.password?.[0]).toBe(
      "La contraseña es requerida",
    );
  });

  it("fails with missing fields", () => {
    const result = loginSchema.safeParse({});
    expect(result.success).toBe(false);
  });
});

describe("registerSchema", () => {
  const valid = {
    name: "Jorge",
    email: "a@b.com",
    password: "12345678",
  };

  it("passes with valid data", () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it("fails with empty name", () => {
    const r = registerSchema.safeParse({ ...valid, name: "" });
    expect(r.success).toBe(false);
    expect(r.error!.flatten().fieldErrors.name?.[0]).toBe(
      "El nombre es requerido",
    );
  });

  it("fails with short password", () => {
    const r = registerSchema.safeParse({ ...valid, password: "123" });
    expect(r.success).toBe(false);
    expect(r.error!.flatten().fieldErrors.password?.[0]).toBe(
      "La contraseña debe tener al menos 8 caracteres",
    );
  });

  it("fails with invalid email", () => {
    const r = registerSchema.safeParse({ ...valid, email: "bad" });
    expect(r.success).toBe(false);
  });
});

describe("forgotPasswordSchema", () => {
  it("passes with valid email", () => {
    expect(
      forgotPasswordSchema.safeParse({ email: "a@b.com" }).success,
    ).toBe(true);
  });

  it("fails with invalid email", () => {
    expect(forgotPasswordSchema.safeParse({ email: "bad" }).success).toBe(
      false,
    );
  });
});

describe("resetPasswordSchema", () => {
  it("passes with valid data", () => {
    expect(
      resetPasswordSchema.safeParse({ token: "abc", password: "12345678" })
        .success,
    ).toBe(true);
  });

  it("fails with empty token", () => {
    expect(
      resetPasswordSchema.safeParse({ token: "", password: "12345678" })
        .success,
    ).toBe(false);
  });

  it("fails with short password", () => {
    expect(
      resetPasswordSchema.safeParse({ token: "abc", password: "123" }).success,
    ).toBe(false);
  });

  it("fails with password over 255 chars", () => {
    expect(
      resetPasswordSchema.safeParse({ token: "abc", password: "a".repeat(256) })
        .success,
    ).toBe(false);
  });
});
