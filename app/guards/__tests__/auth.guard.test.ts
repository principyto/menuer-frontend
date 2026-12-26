import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@lib", () => ({
  getTokenFromCookie: vi.fn(),
}));

import { requireGuest, requireAuth } from "@guards/auth.guard";
import { getTokenFromCookie } from "@lib";

const mockedGetToken = vi.mocked(getTokenFromCookie);

beforeEach(() => {
  mockedGetToken.mockReset();
});

function requestWithCookie(cookie: string) {
  return new Request("http://localhost/test", {
    headers: { Cookie: cookie },
  });
}

describe("requireGuest", () => {
  it("does nothing when no token in request", async () => {
    mockedGetToken.mockReturnValue(null);
    const req = requestWithCookie("");
    await expect(requireGuest(req)).resolves.toBeUndefined();
  });

  it("throws redirect when token exists in request cookie", async () => {
    mockedGetToken.mockReturnValue("abc");
    const req = requestWithCookie("auth_token=abc");
    try {
      await requireGuest(req);
      expect.fail("should have thrown");
    } catch (e) {
      expect(e).toBeInstanceOf(Response);
      expect((e as Response).status).toBe(302);
      expect((e as Response).headers.get("Location")).toBe("/dashboard");
    }
  });
});

describe("requireAuth", () => {
  it("returns token when present in request cookie", async () => {
    mockedGetToken.mockReturnValue("abc");
    const req = requestWithCookie("auth_token=abc");
    const token = await requireAuth(req);
    expect(token).toBe("abc");
  });

  it("throws redirect when no token in request", async () => {
    mockedGetToken.mockReturnValue(null);
    const req = requestWithCookie("");
    try {
      await requireAuth(req);
      expect.fail("should have thrown");
    } catch (e) {
      expect(e).toBeInstanceOf(Response);
      expect((e as Response).status).toBe(302);
      expect((e as Response).headers.get("Location")).toBe("/login");
    }
  });
});
