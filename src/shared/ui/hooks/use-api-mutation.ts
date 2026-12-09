"use client";

import { type QueryKey, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ApiError } from "../lib/api-client";

/**
 * Shared mutation hook: runs a call through apiClient and invalidates the given keys on success.
 * Context hooks (useCreatePerson, useAskQuestion, …) wrap this with their path and keys.
 */
export function useApiMutation<TInput, TResult>(
  mutate: (input: TInput) => Promise<TResult>,
  invalidate: (input: TInput, result: TResult) => QueryKey[] = () => [],
) {
  const queryClient = useQueryClient();
  return useMutation<TResult, ApiError, TInput>({
    mutationFn: mutate,
    onSuccess: async (result, input) => {
      await Promise.all(
        invalidate(input, result).map((queryKey) => queryClient.invalidateQueries({ queryKey })),
      );
    },
  });
}
