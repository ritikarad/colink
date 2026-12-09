import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/contexts/*/infrastructure/schema.ts",
  out: "./drizzle",
  schemaFilter: ["identity", "profile", "notebook", "qa", "growth"],
  dbCredentials: { url: process.env.DATABASE_URL ?? "" },
});
