import { identity } from "@/contexts/identity/infrastructure/container";
import { defineRoute } from "../_lib/route";

export const GET = defineRoute({ auth: "member", handler: ({ actor }) => identity.getMe(actor) });

export const DELETE = defineRoute({
  auth: "member",
  handler: async ({ actor }) => {
    await identity.deleteAccount(actor);
  },
});
