import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@config", () => ({ env: { apiUrl: "" } }));

import { ApiError, get, post, put, del, patch } from "@lib/api-client";

const mockFetch = vi.fn();
vi.stubGlobal("fetch", mockFetch);

function jsonResponse(body: unknown, status = 200, statusText = "OK") {
  if (status === 204) return new Response(null, { status, statusText });
  return new Response(JSON.stringify(body), {
    status,
    statusText,
    headers: { "Content-Type": "application/json" },
  });
}

beforeEach(() => {
  mockFetch.mockReset();
});

describe("ApiError", () => {
  it("stores status, errors, and code", () => {
    const err = new ApiError(400, ["bad", "input"], "E_VALIDATION_ERROR");
    expect(err.status).toBe(400);
    expect(err.errors).toEqual(["bad", "input"]);
    expect(err.code).toBe("E_VALIDATION_ERROR");
    expect(err.message).toBe("bad, input");
    expect(err).toBeInstanceOf(Error);
  });
});

describe("request helpers", () => {
  it("get sends GET and returns json", async () => {
    mockFetch.mockResolvedValue(jsonResponse({ ok: true }));
    const data = await get("/test");
    expect(data).toEqual({ ok: true });
    expect(mockFetch.mock.calls[0][1].method).toBe("GET");
  });

  it("post sends POST with JSON body", async () => {
    mockFetch.mockResolvedValue(jsonResponse({ id: 1 }));
    const data = await post("/items", { name: "x" });
    expect(data).toEqual({ id: 1 });
    const opts = mockFetch.mock.calls[0][1];
    expect(opts.method).toBe("POST");
    expect(opts.body).toBe(JSON.stringify({ name: "x" }));
  });

  it("put sends PUT with JSON body", async () => {
    mockFetch.mockResolvedValue(jsonResponse({ updated: true }));
    await put("/items/1", { name: "y" });
    const opts = mockFetch.mock.calls[0][1];
    expect(opts.method).toBe("PUT");
    expect(opts.body).toBe(JSON.stringify({ name: "y" }));
  });

  it("patch sends PATCH with JSON body", async () => {
    mockFetch.mockResolvedValue(jsonResponse({ patched: true }));
    await patch("/items/1", { name: "z" });
    const opts = mockFetch.mock.calls[0][1];
    expect(opts.method).toBe("PATCH");
    expect(opts.body).toBe(JSON.stringify({ name: "z" }));
  });

  it("del sends DELETE", async () => {
    mockFetch.mockResolvedValue(jsonResponse(null, 204, "No Content"));
    await del("/items/1");
    expect(mockFetch.mock.calls[0][1].method).toBe("DELETE");
  });

  it("returns undefined for 204 responses", async () => {
    mockFetch.mockResolvedValue(jsonResponse(null, 204, "No Content"));
    const data = await get("/empty");
    expect(data).toBeUndefined();
  });

  it("throws ApiError with string errors on failure", async () => {
    mockFetch.mockResolvedValue(
      jsonResponse({ errors: ["Not Found"] }, 404, "Not Found"),
    );
    try {
      await get("/missing");
      expect.fail("should have thrown");
    } catch (e) {
      expect(e).toBeInstanceOf(ApiError);
      expect((e as ApiError).status).toBe(404);
      expect((e as ApiError).errors).toEqual(["Not Found"]);
    }
  });

  it("normalizes object errors to strings", async () => {
    mockFetch.mockResolvedValue(
      jsonResponse({ errors: [{ message: "bad email" }] }, 422, "Unprocessable"),
    );
    try {
      await post("/register", {});
    } catch (e) {
      expect((e as ApiError).errors).toEqual(["bad email"]);
    }
  });

  it("extracts error code from first error", async () => {
    mockFetch.mockResolvedValue(
      jsonResponse(
        { errors: [{ message: "stale", code: "E_STALE_DATA" }] },
        409,
        "Conflict",
      ),
    );
    try {
      await post("/update", {});
    } catch (e) {
      expect((e as ApiError).code).toBe("E_STALE_DATA");
    }
  });

  it("falls back to statusText when error object has no message", async () => {
    mockFetch.mockResolvedValue(
      jsonResponse({ errors: [{ code: 123 }] }, 400, "Bad Request"),
    );
    try {
      await get("/bad");
    } catch (e) {
      expect((e as ApiError).errors).toEqual(["Bad Request"]);
    }
  });

  it("falls back to statusText when body has no errors array", async () => {
    mockFetch.mockResolvedValue(
      jsonResponse({ detail: "nope" }, 500, "Internal Server Error"),
    );
    try {
      await get("/fail");
    } catch (e) {
      expect((e as ApiError).errors).toEqual(["Internal Server Error"]);
    }
  });

  it("handles non-JSON error responses", async () => {
    mockFetch.mockResolvedValue(
      new Response("gateway timeout", { status: 502, statusText: "Bad Gateway" }),
    );
    try {
      await get("/timeout");
    } catch (e) {
      expect((e as ApiError).status).toBe(502);
      expect((e as ApiError).errors).toEqual(["Bad Gateway"]);
    }
  });

  it("sets Content-Type header", async () => {
    mockFetch.mockResolvedValue(jsonResponse({}));
    await get("/test");
    expect(mockFetch.mock.calls[0][1].headers["Content-Type"]).toBe("application/json");
  });

  it("injects Authorization header when token provided", async () => {
    mockFetch.mockResolvedValue(jsonResponse({}));
    await get("/test", "tok");
    expect(mockFetch.mock.calls[0][1].headers.Authorization).toBe("Bearer tok");
  });

  it("omits Authorization header when no token", async () => {
    mockFetch.mockResolvedValue(jsonResponse({}));
    await get("/test");
    expect(mockFetch.mock.calls[0][1].headers.Authorization).toBeUndefined();
  });
});
