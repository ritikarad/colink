"use client";

import { useApiMutation } from "@/shared/ui/hooks/use-api-mutation";
import { apiClient } from "@/shared/ui/lib/api-client";
import { apiRoutes, pageRoutes } from "@/shared/ui/lib/routes";

/** Resend verification link (cmd:identity.resend-verification). */
export function useResendVerification() {
  return useApiMutation((email: string) =>
    apiClient.post<unknown>(apiRoutes.auth.resendVerification(), {
      email,
      callbackURL: pageRoutes.home(),
    }),
  );
}
