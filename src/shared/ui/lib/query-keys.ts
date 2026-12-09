/** Every TanStack Query key, defined once so invalidation stays consistent (code-structure §2). */
export const queryKeys = {
  me: () => ["identity", "me"] as const,
} as const;
