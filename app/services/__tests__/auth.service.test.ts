import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@lib", () => ({
  post: vi.fn(),
}));

import { getToken, setToken, removeToken, login, register } from "@services/auth.service";
import { post } from "@lib";

const mockedPost = vi.mocked(post);

beforeEach(() => {
  vi.restoreAllMocks();
  // Clear cookies
  Object.defineProperty(globalThis, "document", {
    value: { cookie: "" },
    writable: true,
    configurable: true,
  });
});

describe("getToken", () => {
  it("returns token from cookie", () => {
    globalThis.document = { cookie: "auth_token=abc123" } as Document;
    expect(getToken()).toBe("abc123");
  });

  it("returns token when other cookies exist", () => {
    globalThis.document = {
      cookie: "other=x; auth_token=tok; more=y",
    } as Document;
    expect(getToken()).toBe("tok");
  });

  it("returns null when cookie is missing", () => {
    globalThis.document = { cookie: "other=x" } as Document;
    expect(getToken()).toBeNull();
  });

  it("returns null when document is undefined", () => {
    // @ts-expect-error - simulating server
    delete globalThis.document;
    expect(getToken()).toBeNull();
  });

  it("decodes URI-encoded token", () => {
    globalThis.document = {
      cookie: `auth_token=${encodeURIComponent("a+b=c")}`,
    } as Document;
    expect(getToken()).toBe("a+b=c");
  });
});

describe("setToken", () => {
  it("sets cookie with correct attributes", () => {
    const doc = { cookie: "" } as Document;
    globalThis.document = doc;
    setToken("mytoken");
    expect(doc.cookie).toContain("auth_token=mytoken");
    expect(doc.cookie).toContain("path=/");
    expect(doc.cookie).toContain("SameSite=Lax");
  });

  it("does nothing on server", () => {
    // @ts-expect-error - simulating server
    delete globalThis.document;
    expect(() => setToken("tok")).not.toThrow();
  });
});

describe("removeToken", () => {
  it("sets cookie with max-age=0", () => {
    const doc = { cookie: "" } as Document;
    globalThis.document = doc;
    removeToken();
    expect(doc.cookie).toContain("max-age=0");
  });

  it("does nothing on server", () => {
    // @ts-expect-error - simulating server
    delete globalThis.document;
    expect(() => removeToken()).not.toThrow();
  });
});

describe("login", () => {
  it("calls post and returns token", async () => {
    const token = { type: "bearer" as const, token: "jwt123", expiresAt: null };
    mockedPost.mockResolvedValue({ data: token });
    const doc = { cookie: "" } as Document;
    globalThis.document = doc;

    const result = await login("a@b.com", "pass");
    expect(mockedPost).toHaveBeenCalledWith("/login", {
      email: "a@b.com",
      password: "pass",
    });
    expect(result).toEqual(token);
    expect(doc.cookie).toContain("auth_token=jwt123");
  });

  it("propagates errors", async () => {
    mockedPost.mockRejectedValue(new Error("fail"));
    await expect(login("a@b.com", "pass")).rejects.toThrow("fail");
  });
});

describe("register", () => {
  it("calls post with name, email, password", async () => {
    mockedPost.mockResolvedValue({ data: { user: {}, token: "jwt123" } });
    await register("Jorge", "a@b.com", "pass");
    expect(mockedPost).toHaveBeenCalledWith("/register", {
      fullName: "Jorge",
      email: "a@b.com",
      password: "pass",
    });
  });
});
