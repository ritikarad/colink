"use client";

import { type QueryKey, type UseQueryOptions, useQuery } from "@tanstack/react-query";
import { type ApiError, apiClient } from "../lib/api-client";

/** Shared GET hook: every context's read hooks are built on this, never on fetch directly. */
export function useApiQuery<T>(
  key: QueryKey,
  path: string | null,
  options?: Omit<UseQueryOptions<T, ApiError>, "queryKey" | "queryFn">,
) {
  return useQuery<T, ApiError>({
    queryKey: key,
    queryFn: () => apiClient.get<T>(path as string),
    enabled: path !== null && (options?.enabled ?? true),
    ...options,
  });
}
