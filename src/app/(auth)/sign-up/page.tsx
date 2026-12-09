import type { Metadata } from "next";
import { SignUpForm } from "@/contexts/identity/ui/components/sign-up-form";

export const metadata: Metadata = { title: "Create account · CoLink" };

export default function SignUpPage() {
  return <SignUpForm />;
}
