import type { Metadata } from "next";
import { ResetPasswordForm } from "@/contexts/identity/ui/components/reset-password-form";

export const metadata: Metadata = { title: "Reset password · CoLink" };

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}
