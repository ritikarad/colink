import type { Metadata } from "next";
import { VerifyEmailPanel } from "@/contexts/identity/ui/components/verify-email-panel";
import { firstParam, type SearchParams } from "@/shared/ui/lib/search-params";

export const metadata: Metadata = { title: "Check your email · CoLink" };

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  return <VerifyEmailPanel email={firstParam(params.email)} />;
}
