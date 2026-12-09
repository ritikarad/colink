"use client";

import { useApiMutation } from "@/shared/ui/hooks/use-api-mutation";
import { apiClient } from "@/shared/ui/lib/api-client";
import { queryKeys } from "@/shared/ui/lib/query-keys";
import { apiRoutes } from "@/shared/ui/lib/routes";

export interface LogInInput {
  email: string;
  password: string;
}

/** Log in (cmd:identity.log-in). Refreshes the current-member query on success. */
export function useLogIn() {
  return useApiMutation(
    (input: LogInInput) =>
      apiClient.post<unknown>(apiRoutes.auth.logIn(), { ...input, rememberMe: true }),
    () => [queryKeys.me()],
  );
}
