import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, apiClient } from "./api-client";
import { withQuery } from "./routes";

afterEach(() => vi.unstubAllGlobals());

describe("apiClient", () => {
  it("parses the wire error into an ApiError", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        Response.json(
          { error: { code: "validation", message: "Name is empty.", field: "name" } },
          { status: 422 },
        ),
      ),
    );
    const failure = await apiClient.post("/api/x", {}).catch((e: unknown) => e);
    expect(failure).toBeInstanceOf(ApiError);
    expect(failure).toMatchObject({ status: 422, code: "validation", field: "name" });
  });

  it("parses Better Auth's flat error body and keeps its reason code", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        Response.json(
          { code: "EMAIL_NOT_VERIFIED", message: "Email not verified" },
          { status: 403 },
        ),
      ),
    );
    await expect(apiClient.post("/api/auth/sign-in/email", {})).rejects.toMatchObject({
      status: 403,
      code: "forbidden",
      reason: "EMAIL_NOT_VERIFIED",
    });
  });

  it("maps a bare 429 to a rate-limit error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("", { status: 429 })),
    );
    await expect(apiClient.post("/api/auth/sign-in/email", {})).rejects.toMatchObject({
      reason: "TOO_MANY_REQUESTS",
    });
  });

  it("returns undefined for 204", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(null, { status: 204 })),
    );
    expect(await apiClient.delete("/api/x")).toBeUndefined();
  });

  it("falls back to a generic error for non-JSON failures", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("oops", { status: 502 })),
    );
    await expect(apiClient.get("/api/x")).rejects.toMatchObject({ code: "internal", status: 502 });
  });
});

describe("withQuery", () => {
  it("drops empty values", () => {
    expect(withQuery("/api/members", { team: "Data", sort: undefined, q: "" })).toBe(
      "/api/members?team=Data",
    );
  });
});
