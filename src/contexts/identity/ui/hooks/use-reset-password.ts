"use client";

import { useApiMutation } from "@/shared/ui/hooks/use-api-mutation";
import { apiClient } from "@/shared/ui/lib/api-client";
import { apiRoutes } from "@/shared/ui/lib/routes";

export interface ResetPasswordInput {
  token: string;
  newPassword: string;
}

/** Save password (cmd:identity.reset-password) from the emailed reset link. */
export function useResetPassword() {
  return useApiMutation((input: ResetPasswordInput) =>
    apiClient.post<unknown>(apiRoutes.auth.resetPassword(), input),
  );
}
