import type { z } from "zod";
import type { Actor } from "../application/actor";
import { Forbidden, Unauthenticated, ValidationFailed } from "../domain/errors";
import { logger } from "../infrastructure/logger";
import { toWireError } from "./api-error";

/**
 * The one way an API route is written (code-structure §2, plan ADR-002):
 * session → Actor, zod-validated input, a use-case call, and uniform error mapping.
 * Route files stay thin: they declare a spec and call application code — nothing else.
 */
export type AuthMode = "public" | "member" | "admin";
export type ActorFor<A extends AuthMode> = A extends "public" ? Actor | null : Actor;
export type ResolveActor = (request: Request) => Promise<Actor | null>;

export interface RouteSpec<A extends AuthMode, B, Q, P, R> {
  auth: A;
  body?: z.ZodType<B>;
  query?: z.ZodType<Q>;
  /** Status for a successful response with content (default 200). */
  status?: number;
  handler: (input: {
    actor: ActorFor<A>;
    body: B;
    query: Q;
    params: P;
    request: Request;
  }) => Promise<R>;
}

type RouteContext<P> = { params: Promise<P> };

export function createRouteFactory(resolveActor: ResolveActor) {
  return function defineRoute<
    A extends AuthMode,
    B = undefined,
    Q = undefined,
    P = Record<string, string>,
    R = unknown,
  >(spec: RouteSpec<A, B, Q, P, R>) {
    return async (request: Request, context?: RouteContext<P>): Promise<Response> => {
      try {
        const actor = await authorise(spec.auth, await resolveActor(request));
        const body = spec.body ? parse(spec.body, await readJson(request)) : (undefined as B);
        const query = spec.query
          ? parse(spec.query, Object.fromEntries(new URL(request.url).searchParams))
          : (undefined as Q);
        const params = (context ? await context.params : {}) as P;
        const result = await spec.handler({
          actor: actor as ActorFor<A>,
          body,
          query,
          params,
          request,
        });
        if (result === undefined) return new Response(null, { status: 204 });
        return Response.json(result, { status: spec.status ?? 200 });
      } catch (error) {
        const { status, body } = toWireError(error);
        if (status >= 500) {
          logger.error("Unhandled route error", {
            path: new URL(request.url).pathname,
            method: request.method,
            error: String(error),
          });
        }
        return Response.json(body, { status });
      }
    };
  };
}

async function authorise(mode: AuthMode, actor: Actor | null): Promise<Actor | null> {
  if (mode === "public") return actor;
  if (!actor) throw new Unauthenticated();
  if (mode === "admin" && !actor.isAdmin)
    throw new Forbidden("This action needs an admin account.");
  return actor;
}

async function readJson(request: Request): Promise<unknown> {
  const text = await request.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw new ValidationFailed("body", "The request body is not valid JSON. Send a JSON object.");
  }
}

function parse<T>(schema: z.ZodType<T>, input: unknown): T {
  const result = schema.safeParse(input);
  if (result.success) return result.data;
  const issue = result.error.issues[0];
  const field = issue?.path.map(String).join(".") || "body";
  throw new ValidationFailed(field, issue?.message ?? "The request is not valid.");
}
