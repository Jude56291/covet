"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import toast from "react-hot-toast";
import { loginAction } from "@/lib/auth/actions";
import { loginSchema, toFieldErrors, type FieldErrors } from "@/lib/auth/validation";
import { Checkbox, Field, PasswordInput, PrimaryButton, TextInput, type FieldSize } from "./fields";

type Variant = "customer" | "vendor" | "admin";

const sizeFor: Record<Variant, FieldSize> = { customer: "store", vendor: "vendor", admin: "store" };

export function LoginForm({ variant }: { variant: Variant }) {
  const from = useSearchParams().get("from") ?? undefined;
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, startTransition] = useTransition();
  const size = sizeFor[variant];
  const isVendor = variant === "vendor";

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const input = {
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      remember: form.get("remember") === "on",
    };

    const parsed = loginSchema.safeParse(input);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      return;
    }
    setErrors({});

    startTransition(async () => {
      // On success the action redirects, so a returned value always means failure.
      const result = await loginAction(input, from);      if (result?.fieldErrors) setErrors(result.fieldErrors);
      if (result?.error) toast.error(result.error);
    });
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Sign in">
      <Field
        label={isVendor ? "Your Email" : "Email"}
        size={size}
        error={errors.email}
        className={isVendor ? "mb-5.5" : "mb-5"}
      >
        {({ id, errorId, invalid }) => (
          <TextInput
            id={id}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={isVendor ? "email@address.com" : "you@example.com"}
            fieldSize={size}
            invalid={invalid}
            errorId={errorId}
            autoFocus
          />
        )}
      </Field>

      <Field label="Password" size={size} error={errors.password} className={isVendor ? "mb-5.5" : "mb-4"}>
        {({ id, errorId, invalid }) => (
          <PasswordInput
            id={id}
            name="password"
            autoComplete="current-password"
            placeholder={isVendor ? "8+ characters required" : "Enter your password"}
            fieldSize={size}
            invalid={invalid}
            errorId={errorId}
          />
        )}
      </Field>

      <div className={`flex items-center justify-between ${isVendor ? "mb-7" : "mb-6.5"}`}>
        <Checkbox
          name="remember"
          label={
            <span className="font-sans text-ui font-medium leading-none text-ink-soft">
              {isVendor ? "Remember Me" : "Remember me"}
            </span>
          }
        />
        {isVendor && (
          <Link href="/vendor/register" className="font-sans text-ui font-semibold leading-none">
            Register New Account
          </Link>
        )}
      </div>

      <PrimaryButton
        type="submit"
        pending={pending}
        pendingLabel="Signing in…"
        className={isVendor ? "h-13.5 w-full text-body-lg" : "h-13 w-full text-body"}
      >
        Sign in
      </PrimaryButton>
    </form>
  );
}
