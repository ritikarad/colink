"use client";

import { useApiMutation } from "@/shared/ui/hooks/use-api-mutation";
import { apiClient } from "@/shared/ui/lib/api-client";
import { apiRoutes, pageRoutes } from "@/shared/ui/lib/routes";

export interface SignUpInput {
  name: string;
  email: string;
  password: string;
}

/** Create account (cmd:identity.sign-up). Success sends a verification link; no session yet. */
export function useSignUp() {
  return useApiMutation((input: SignUpInput) =>
    apiClient.post<unknown>(apiRoutes.auth.signUp(), { ...input, callbackURL: pageRoutes.home() }),
  );
}
