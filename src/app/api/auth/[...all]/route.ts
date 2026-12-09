import { getAuth } from "@/contexts/identity/infrastructure/container";

/** Better Auth endpoints: sign up, log in, log out, verify email, reset password (ID-FR-1..5). */
export const GET = (request: Request) => getAuth().handler(request);
export const POST = (request: Request) => getAuth().handler(request);
