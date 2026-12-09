"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { Button } from "@/shared/ui/components/ui/button";
import { Notice } from "@/shared/ui/components/ui/notice";
import { TextField } from "@/shared/ui/components/ui/text-field";
import { TextLink } from "@/shared/ui/components/ui/text-link";
import { pageRoutes, withQuery } from "@/shared/ui/lib/routes";
import { useResetPassword } from "../hooks/use-reset-password";
import { authErrorCopy, fieldError, formError } from "../lib/auth-error-copy";
import { AuthHeading } from "./auth-heading";

/** Screen identity.new-password — reached from the reset link (?token=… or ?error=…). */
export function NewPasswordForm({ token, linkError }: { token?: string; linkError?: string }) {
  const router = useRouter();
  const reset = useResetPassword();
  const [password, setPassword] = useState("");
  const failure = authErrorCopy(reset.error);

  if (!token || linkError) {
    return (
      <>
        <AuthHeading title="Choose a new password" hint="This reset link cannot be used." />
        <Notice tone="error">
          This reset link is not valid or has expired. Request a new reset link.
        </Notice>
        <p className="mt-6 text-md text-muted">
          <TextLink href={pageRoutes.resetPassword()}>Reset password</TextLink>
        </p>
      </>
    );
  }

  const submit = (event: FormEvent) => {
    event.preventDefault();
    reset.mutate(
      { token, newPassword: password },
      { onSuccess: () => router.push(withQuery(pageRoutes.logIn(), { done: "password-saved" })) },
    );
  };

  return (
    <>
      <AuthHeading title="Choose a new password" hint="This logs you out everywhere else." />
      <form className="flex flex-col gap-4" onSubmit={submit} noValidate>
        <TextField
          label="New password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          hint="At least 12 characters."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldError(failure, "password")}
        />
        {formError(failure) && <Notice tone="error">{formError(failure)}</Notice>}
        <Button type="submit" block busy={reset.isPending}>
          Save password
        </Button>
      </form>
    </>
  );
}
