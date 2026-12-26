"use client";

import { ChevronDown } from "lucide-react";
import { useRef, useState, useTransition, type FormEvent } from "react";
import toast from "react-hot-toast";
import { registerVendorAction } from "@/lib/auth/actions";
import {
  toFieldErrors,
  vendorAccountSchema,
  vendorStoreSchema,
  type FieldErrors,
} from "@/lib/auth/validation";
import { Field, PasswordInput, PrimaryButton, TextInput } from "./fields";

const STEP_ONE_FIELDS = ["email", "phone", "password", "confirmPassword"] as const;

type Account = { email: string; phone: string; password: string; confirmPassword: string };

export function VendorRegisterForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, startTransition] = useTransition();
  // Step-one values survive moving to step two (its inputs unmount).
  const account = useRef<Account>({ email: "", phone: "", password: "", confirmPassword: "" });

  function onNext(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const values: Account = {
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      password: String(form.get("password") ?? ""),
      confirmPassword: String(form.get("confirmPassword") ?? ""),
    };
    account.current = values;
    const parsed = vendorAccountSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setStep(2);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const store = { name: String(form.get("name") ?? ""), storeName: String(form.get("storeName") ?? "") };
    const parsed = vendorStoreSchema.safeParse(store);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      return;
    }
    setErrors({});

    startTransition(async () => {
      const result = await registerVendorAction({ ...account.current, ...store });
      if (result?.fieldErrors) {
        setErrors(result.fieldErrors);
        // e.g. "email already taken" belongs to step one.
        if (STEP_ONE_FIELDS.some((f) => result.fieldErrors?.[f])) setStep(1);
        const first = Object.values(result.fieldErrors)[0];
        if (first) toast.error(first);
      }
      if (result?.error) toast.error(result.error);
    });
  }

  return (
    <div className="rounded-xl border border-line-soft bg-surface px-8 py-7.5 shadow-md">
      <div className="mb-5.5 flex items-baseline justify-between gap-4">
        <h2 className="font-display text-title font-bold leading-none text-ink">
          {step === 1 ? "Create An Account" : "Set Up Your Store"}
        </h2>
        <span className="font-sans text-meta font-semibold uppercase leading-none tracking-caps text-muted-soft">
          Step {step} of 2
        </span>
      </div>

      {step === 1 ? (
        <form key="account" noValidate onSubmit={onNext} aria-label="Account details">
          <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
            <Field label="Email" required size="compact" error={errors.email}>
              {({ id, errorId, invalid }) => (
                <TextInput
                  id={id}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Ex: example@gmail.com"
                  defaultValue={account.current.email}
                  fieldSize="compact"
                  invalid={invalid}
                  errorId={errorId}
                />
              )}
            </Field>
            <Field label="Phone" required size="compact" error={errors.phone}>
              {({ id, errorId, invalid }) => (
                <TextInput
                  id={id}
                  name="phone"
                  type="tel"
                  autoComplete="tel-national"
                  placeholder="Enter phone number"
                  defaultValue={account.current.phone}
                  fieldSize="compact"
                  invalid={invalid}
                  errorId={errorId}
                  leading={
                    <span className="flex h-full items-center gap-1.5 whitespace-nowrap border-r border-line px-3 font-sans text-ui font-medium leading-none text-ink-soft">
                      +1
                      <ChevronDown size={13} className="text-muted" aria-hidden />
                    </span>
                  }
                />
              )}
            </Field>
            <Field label="Password" required size="compact" error={errors.password}>
              {({ id, errorId, invalid }) => (
                <PasswordInput
                  id={id}
                  name="password"
                  autoComplete="new-password"
                  placeholder="Minimum 8 characters long"
                  defaultValue={account.current.password}
                  fieldSize="compact"
                  invalid={invalid}
                  errorId={errorId}
                />
              )}
            </Field>
            <Field label="Confirm Password" required size="compact" error={errors.confirmPassword}>
              {({ id, errorId, invalid }) => (
                <PasswordInput
                  id={id}
                  name="confirmPassword"
                  autoComplete="new-password"
                  placeholder="Confirm password"
                  defaultValue={account.current.confirmPassword}
                  fieldSize="compact"
                  invalid={invalid}
                  errorId={errorId}
                />
              )}
            </Field>
          </div>
          <div className="mt-6 flex justify-end">
            <PrimaryButton type="submit" className="h-12 px-7 text-body">
              Proceed To Next
            </PrimaryButton>
          </div>
        </form>
      ) : (
        <form key="store" noValidate onSubmit={onSubmit} aria-label="Store details">
          <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
            <Field label="Your Name" required size="compact" error={errors.name}>
              {({ id, errorId, invalid }) => (
                <TextInput
                  id={id}
                  name="name"
                  autoComplete="name"
                  placeholder="Ex: Jordan Hale"
                  fieldSize="compact"
                  invalid={invalid}
                  errorId={errorId}
                  autoFocus
                />
              )}
            </Field>
            <Field label="Store Name" required size="compact" error={errors.storeName}>
              {({ id, errorId, invalid }) => (
                <TextInput
                  id={id}
                  name="storeName"
                  autoComplete="organization"
                  placeholder="Ex: Hanover Electronics"
                  fieldSize="compact"
                  invalid={invalid}
                  errorId={errorId}
                />
              )}
            </Field>
          </div>
          <p className="mt-4 font-sans text-small leading-normal text-muted">
            New stores are reviewed by the Covet team before going live. You can sign in right away to
            check your approval status.
          </p>
          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setErrors({});
                setStep(1);
              }}
              disabled={pending}
              className="h-12 cursor-pointer rounded-md border border-line bg-surface px-6 font-display text-body font-bold leading-none text-ink-soft transition-colors hover:bg-field disabled:cursor-not-allowed"
            >
              Back
            </button>
            <PrimaryButton type="submit" pending={pending} pendingLabel="Creating store…" className="h-12 px-7 text-body">
              Create Store
            </PrimaryButton>
          </div>
        </form>
      )}
    </div>
  );
}
