import type { Metadata } from "next";
import { LogInForm } from "@/contexts/identity/ui/components/log-in-form";
import { firstParam, type SearchParams } from "@/shared/ui/lib/search-params";

export const metadata: Metadata = { title: "Log in · CoLink" };

export default async function LogInPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  return <LogInForm arrival={firstParam(params.done)} />;
}
