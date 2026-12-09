"use client";

import { useApiMutation } from "@/shared/ui/hooks/use-api-mutation";
import { apiClient } from "@/shared/ui/lib/api-client";
import { queryKeys } from "@/shared/ui/lib/query-keys";
import { apiRoutes } from "@/shared/ui/lib/routes";

/** Log out (cmd:identity.log-out): recoverable, acts immediately. */
export function useLogOut() {
  return useApiMutation(
    () => apiClient.post<unknown>(apiRoutes.auth.logOut()),
    () => [queryKeys.me()],
  );
}
