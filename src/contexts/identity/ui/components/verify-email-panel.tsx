"use client";

import { Button } from "@/shared/ui/components/ui/button";
import { Notice } from "@/shared/ui/components/ui/notice";
import { TextLink } from "@/shared/ui/components/ui/text-link";
import { pageRoutes } from "@/shared/ui/lib/routes";
import { useResendVerification } from "../hooks/use-resend-verification";
import { authErrorCopy } from "../lib/auth-error-copy";
import { AuthHeading } from "./auth-heading";

/** Screen identity.verify-email — waits for the emailed verification link. */
export function VerifyEmailPanel({ email }: { email?: string }) {
  const resend = useResendVerification();
  const failure = authErrorCopy(resend.error);

  return (
    <>
      <AuthHeading title="Check your email" hint="One step left before you can use CoLink." />
      <div className="flex flex-col gap-4">
        <p className="text-md text-body">
          {email ? (
            <>
              We sent a verification link to{" "}
              <strong className="font-strong text-ink">{email}</strong>.
            </>
          ) : (
            "We sent you a verification link."
          )}{" "}
          Open it to finish creating your account.
        </p>
        {resend.isSuccess && <Notice>Verification link sent.</Notice>}
        {failure && <Notice tone="error">{failure.message}</Notice>}
        {email && (
          <Button variant="secondary" busy={resend.isPending} onClick={() => resend.mutate(email)}>
            Resend verification link
          </Button>
        )}
      </div>
      <p className="mt-6 text-md text-muted">
        Wrong address? <TextLink href={pageRoutes.signUp()}>Create account</TextLink>
      </p>
    </>
  );
}
