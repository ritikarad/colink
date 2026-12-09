"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { Button } from "@/shared/ui/components/ui/button";
import { Notice } from "@/shared/ui/components/ui/notice";
import { TextField } from "@/shared/ui/components/ui/text-field";
import { TextLink } from "@/shared/ui/components/ui/text-link";
import { pageRoutes } from "@/shared/ui/lib/routes";
import { useLogIn } from "../hooks/use-log-in";
import { useResendVerification } from "../hooks/use-resend-verification";
import { authErrorCopy, fieldError, formError } from "../lib/auth-error-copy";
import { AuthHeading } from "./auth-heading";

/** Feedback carried over from the previous screen (?done=…). */
const ARRIVAL: Record<string, string> = {
  "password-saved": "Password saved. Log in with your new password.",
  "account-deleted": "Account deleted.",
};

/** Screen identity.log-in — Log in (form archetype). */
export function LogInForm({ arrival }: { arrival?: string }) {
  const router = useRouter();
  const logIn = useLogIn();
  const resend = useResendVerification();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const failure = authErrorCopy(logIn.error);
  const arrivalNotice = arrival ? ARRIVAL[arrival] : undefined;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    resend.reset();
    logIn.mutate(
      { email: email.trim(), password },
      {
        onSuccess: () => {
          router.push(pageRoutes.home());
          router.refresh();
        },
      },
    );
  };

  return (
    <>
      <AuthHeading title="Log in" hint="Welcome back to CoLink." />
      <form className="flex flex-col gap-4" onSubmit={submit} noValidate>
        {arrivalNotice && !logIn.error && <Notice>{arrivalNotice}</Notice>}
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
        <TextField
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldError(failure, "password")}
        />
        <p className="text-sm">
          <TextLink href={pageRoutes.resetPassword()}>Forgot password?</TextLink>
        </p>
        {formError(failure) && <Notice tone="error">{formError(failure)}</Notice>}
        {failure?.offerResend &&
          (resend.isSuccess ? (
            <Notice>Verification link sent.</Notice>
          ) : (
            <Button
              variant="secondary"
              busy={resend.isPending}
              onClick={() => resend.mutate(email.trim())}
            >
              Resend verification link
            </Button>
          ))}
        <Button type="submit" block busy={logIn.isPending}>
          Log in
        </Button>
      </form>
      <p className="mt-6 text-md text-muted">
        No account? <TextLink href={pageRoutes.signUp()}>Create account</TextLink>
      </p>
    </>
  );
}
