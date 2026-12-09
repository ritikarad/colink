"use client";

import { useApiMutation } from "@/shared/ui/hooks/use-api-mutation";
import { apiClient } from "@/shared/ui/lib/api-client";
import { apiRoutes, pageRoutes } from "@/shared/ui/lib/routes";

/** Reset password (cmd:identity.request-password-reset): emails a reset link. */
export function useRequestPasswordReset() {
  return useApiMutation((email: string) =>
    apiClient.post<unknown>(apiRoutes.auth.requestPasswordReset(), {
      email,
      redirectTo: pageRoutes.newPassword(),
    }),
  );
}
