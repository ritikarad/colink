import { resolveActor } from "@/contexts/identity/infrastructure/container";
import { createRouteFactory } from "@/shared/http/define-route";

/** Every API route is declared with this (code-structure §2, plan ADR-002). */
export const defineRoute = createRouteFactory(resolveActor);
