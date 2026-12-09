"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { Button } from "@/shared/ui/components/ui/button";
import { Notice } from "@/shared/ui/components/ui/notice";
import { TextField } from "@/shared/ui/components/ui/text-field";
import { TextLink } from "@/shared/ui/components/ui/text-link";
import { pageRoutes } from "@/shared/ui/lib/routes";
import { useSignUp } from "../hooks/use-sign-up";
import { authErrorCopy, fieldError, formError } from "../lib/auth-error-copy";
import { AuthHeading } from "./auth-heading";

/** Screen identity.sign-up — Create account (form archetype). */
export function SignUpForm() {
  const router = useRouter();
  const signUp = useSignUp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const failure = authErrorCopy(signUp.error);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    signUp.mutate(
      { name: name.trim(), email: email.trim(), password },
      { onSuccess: () => router.push(pageRoutes.verifyEmail(email.trim())) },
    );
  };

  return (
    <>
      <AuthHeading title="Create account" hint="Use your CoPoint email address." />
      <form className="flex flex-col gap-4" onSubmit={submit} noValidate>
        <TextField
          label="Name"
          name="name"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={fieldError(failure, "name")}
        />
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
          autoComplete="new-password"
          required
          hint="At least 12 characters."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldError(failure, "password")}
        />
        {formError(failure) && <Notice tone="error">{formError(failure)}</Notice>}
        <Button type="submit" block busy={signUp.isPending}>
          Create account
        </Button>
      </form>
      <p className="mt-6 text-md text-muted">
        Have an account? <TextLink href={pageRoutes.logIn()}>Log in</TextLink>
      </p>
    </>
  );
}
