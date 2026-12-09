import type { Actor } from "@/shared/application/actor";
import { asAccountId } from "@/shared/domain/id";
import type { Auth } from "./auth";

/** Session cookie → Actor for defineRoute. The only bridge from Better Auth to the rest of the app. */
export const createSessionResolver =
  (getAuth: () => Auth) =>
  async (request: Request): Promise<Actor | null> => {
    const session = await getAuth().api.getSession({ headers: request.headers });
    if (!session) return null;
    const role = (session.user as { role?: string }).role;
    return { accountId: asAccountId(session.user.id), isAdmin: role === "admin" };
  };
