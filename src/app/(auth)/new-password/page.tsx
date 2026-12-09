import type { Metadata } from "next";
import { NewPasswordForm } from "@/contexts/identity/ui/components/new-password-form";
import { firstParam, type SearchParams } from "@/shared/ui/lib/search-params";

export const metadata: Metadata = { title: "Choose a new password · CoLink" };

export default async function NewPasswordPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  return <NewPasswordForm token={firstParam(params.token)} linkError={firstParam(params.error)} />;
}
