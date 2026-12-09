"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/shared/ui/components/ui/button";
import { Notice } from "@/shared/ui/components/ui/notice";
import { TextField } from "@/shared/ui/components/ui/text-field";
import { TextLink } from "@/shared/ui/components/ui/text-link";
import { pageRoutes } from "@/shared/ui/lib/routes";
import { useRequestPasswordReset } from "../hooks/use-request-password-reset";
import { authErrorCopy, fieldError, formError } from "../lib/auth-error-copy";
import { AuthHeading } from "./auth-heading";

/** Screen identity.reset-password — emails a reset link (same reply whether or not the account exists). */
export function ResetPasswordForm() {
  const request = useRequestPasswordReset();
  const [email, setEmail] = useState("");
  const failure = authErrorCopy(request.error);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    request.mutate(email.trim());
  };

  return (
    <>
      <AuthHeading title="Reset password" hint="We will email you a reset link." />
      {request.isSuccess ? (
        <Notice>If an account uses {email.trim()}, a reset link is on its way.</Notice>
      ) : (
        <form className="flex flex-col gap-4" onSubmit={submit} noValidate>
          <TextField
            label="Email address"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={fieldError(failure, "email")}
          />
          {formError(failure) && <Notice tone="error">{formError(failure)}</Notice>}
          <Button type="submit" block busy={request.isPending}>
            Reset password
          </Button>
        </form>
      )}
      <p className="mt-6 text-md text-muted">
        <TextLink href={pageRoutes.logIn()}>Back to log in</TextLink>
      </p>
    </>
  );
}
