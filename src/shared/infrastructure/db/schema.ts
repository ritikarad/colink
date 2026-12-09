/**
 * Aggregates every context's Drizzle schema (one Postgres schema per context, plan ADR-003).
 * Contexts add `export * from "@/contexts/{ctx}/infrastructure/schema"` as they land.
 */
export * from "@/contexts/identity/infrastructure/schema";
