"use client";

import Link from "next/link";
import { useState, useTransition, type FormEvent } from "react";
import toast from "react-hot-toast";
import { registerCustomerAction } from "@/lib/auth/actions";
import { customerRegisterSchema, toFieldErrors, type FieldErrors } from "@/lib/auth/validation";
import { Checkbox, Field, PasswordInput, PrimaryButton, TextInput } from "./fields";

export function RegisterForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, startTransition] = useTransition();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const input = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      terms: (form.get("terms") === "on") as true,
    };

    const parsed = customerRegisterSchema.safeParse(input);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      return;
    }
    setErrors({});

    startTransition(async () => {
      const result = await registerCustomerAction(input);
      if (result?.fieldErrors) {
        setErrors(result.fieldErrors);
        const first = Object.values(result.fieldErrors)[0];
        if (first) toast.error(first);
      }
      if (result?.error) toast.error(result.error);
    });
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Create your account">
      <Field label="Name" error={errors.name} className="mb-5">
        {({ id, errorId, invalid }) => (
          <TextInput id={id} name="name" autoComplete="name" placeholder="Your full name" invalid={invalid} errorId={errorId} autoFocus />
        )}
      </Field>

      <Field label="Email" error={errors.email} className="mb-5">
        {({ id, errorId, invalid }) => (
          <TextInput id={id} name="email" type="email" autoComplete="email" placeholder="you@example.com" invalid={invalid} errorId={errorId} />
        )}
      </Field>

      <Field label="Password" error={errors.password} className="mb-5.5">
        {({ id, errorId, invalid }) => (
          <PasswordInput
            id={id}
            name="password"
            autoComplete="new-password"
            placeholder="Minimum 8 characters long"
            invalid={invalid}
            errorId={errorId}
          />
        )}
      </Field>

      <div className="mb-6">
        <Checkbox
          name="terms"
          align="start"
          invalid={Boolean(errors.terms)}
          aria-describedby={errors.terms ? "terms-error" : undefined}
          label={
            <span className="font-sans text-small leading-normal text-muted">
              I agree to Covet&apos;s{" "}
              <Link href="#" className="font-semibold">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="#" className="font-semibold">
                Privacy Policy
              </Link>
              .
            </span>
          }
        />
        {errors.terms && (
          <p id="terms-error" role="alert" className="mt-2 font-sans text-small leading-snug text-error">
            {errors.terms}
          </p>
        )}
      </div>

      <PrimaryButton type="submit" pending={pending} pendingLabel="Creating account…" className="h-13 w-full text-body">
        Create account
      </PrimaryButton>
    </form>
  );
}
