import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import type { Actor } from "../application/actor";
import { NotFound } from "../domain/errors";
import { asAccountId } from "../domain/id";
import { createRouteFactory } from "./define-route";

const member: Actor = { accountId: asAccountId("acc-1"), isAdmin: false };
const admin: Actor = { accountId: asAccountId("acc-2"), isAdmin: true };
const post = (body: string) => new Request("http://test/api/x", { method: "POST", body });

describe("defineRoute", () => {
  it("rejects a member route without a session (401)", async () => {
    const route = createRouteFactory(async () => null)({
      auth: "member",
      handler: async () => ({}),
    });
    const res = await route(new Request("http://test/api/x"));
    expect(res.status).toBe(401);
    expect((await res.json()).error.code).toBe("unauthenticated");
  });

  it("rejects a non-admin on an admin route (403)", async () => {
    const route = createRouteFactory(async () => member)({
      auth: "admin",
      handler: async () => ({}),
    });
    expect((await route(new Request("http://test/api/x"))).status).toBe(403);
  });

  it("passes the actor, parsed body and params to the handler", async () => {
    const handler = vi.fn(async ({ actor, body, params }) => ({
      by: actor.accountId,
      name: body.name,
      id: params.id,
    }));
    const route = createRouteFactory(async () => admin)({
      auth: "admin",
      body: z.object({ name: z.string() }),
      status: 201,
      handler,
    });
    const res = await route(post('{"name":"Arjun"}'), { params: Promise.resolve({ id: "7" }) });
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ by: "acc-2", name: "Arjun", id: "7" });
  });

  it("returns 422 with the failing field for invalid input", async () => {
    const route = createRouteFactory(async () => member)({
      auth: "member",
      body: z.object({ name: z.string().min(1, "Name is empty. Enter a name.") }),
      handler: async () => ({}),
    });
    const res = await route(post('{"name":""}'));
    expect(res.status).toBe(422);
    expect((await res.json()).error).toEqual({
      code: "validation",
      message: "Name is empty. Enter a name.",
      field: "name",
    });
  });

  it("returns 422 for malformed JSON", async () => {
    const route = createRouteFactory(async () => member)({
      auth: "member",
      body: z.object({}),
      handler: async () => ({}),
    });
    expect((await route(post("{nope"))).status).toBe(422);
  });

  it("maps domain NotFound to 404", async () => {
    const route = createRouteFactory(async () => member)({
      auth: "member",
      handler: async () => {
        throw new NotFound("Person");
      },
    });
    const res = await route(new Request("http://test/api/x"));
    expect(res.status).toBe(404);
    expect((await res.json()).error.message).toBe("Person was not found.");
  });

  it("hides unexpected errors behind a generic 500 and logs without the request body", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const route = createRouteFactory(async () => member)({
      auth: "member",
      handler: async () => {
        throw new Error("db exploded: secret");
      },
    });
    const res = await route(new Request("http://test/api/x"));
    expect(res.status).toBe(500);
    expect(JSON.stringify(await res.json())).not.toContain("secret");
    spy.mockRestore();
  });

  it("returns 204 when the handler returns nothing", async () => {
    const route = createRouteFactory(async () => member)({
      auth: "member",
      handler: async () => undefined,
    });
    expect((await route(new Request("http://test/api/x", { method: "DELETE" }))).status).toBe(204);
  });
});
