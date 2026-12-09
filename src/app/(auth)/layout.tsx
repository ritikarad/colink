import type { ReactNode } from "react";
import { AuthLayout } from "@/contexts/identity/ui/components/auth-layout";

/** Shared shell for every auth screen: decorative hero + card. */
export default function AuthGroupLayout({ children }: { children: ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
