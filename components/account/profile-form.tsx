"use client";

import { Camera, ChevronDown, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import toast from "react-hot-toast";
import { Field, PasswordInput, PrimaryButton, TextInput } from "@/components/auth/fields";
import { updateProfileAction } from "@/lib/account/actions";
import { profileSchema, type ProfileInput } from "@/lib/account/validation";
import { toFieldErrors, type FieldErrors } from "@/lib/auth/validation";

type Props = { name: string; firstName: string; lastName: string; phone: string; email: string };

/** "Profile Info" (userdashboard.dc.html): avatar, 2-column form, Update Profile. */
export function ProfileForm({ name, firstName, lastName, phone, email }: Props) {
  const router = useRouter();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, startTransition] = useTransition();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const input: ProfileInput = {
      firstName: String(form.get("firstName") ?? ""),
      lastName: String(form.get("lastName") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      confirmPassword: String(form.get("confirmPassword") ?? ""),
    };

    const parsed = profileSchema.safeParse(input);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      return;
    }
    setErrors({});

    startTransition(async () => {
      const result = await updateProfileAction(input);
      if (result.ok) {
        toast.success("Profile updated");
        for (const f of ["password", "confirmPassword"]) {
          const el = formEl.elements.namedItem(f);
          if (el instanceof HTMLInputElement) el.value = "";
        }
        router.refresh();
        return;
      }
      if (result.fieldErrors) setErrors(result.fieldErrors);
      toast.error(result.error ?? Object.values(result.fieldErrors ?? {})[0] ?? "Please check the form.");
    });
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Profile info">
      <div className="mt-5 mb-8.5 flex flex-col items-center">
        <div className="relative">
          <div className="flex size-30 items-center justify-center rounded-full border border-iris-100 bg-linear-135 from-iris-100 to-iris-50 text-iris-400">
            <User size={56} strokeWidth={1.6} aria-hidden />
          </div>
          <button
            type="button"
            aria-label="Change photo"
            onClick={() => toast("Profile photos are coming soon.")}
            className="absolute right-1 bottom-1 flex size-8.5 cursor-pointer items-center justify-center rounded-full border-3 border-surface bg-iris-500 text-white transition-colors duration-200 hover:bg-iris-600"
          >
            <Camera size={16} strokeWidth={2} aria-hidden />
          </button>
        </div>
        <div className="mt-4 font-display text-subtitle font-bold leading-none text-ink">{name}</div>
      </div>

      <div className="mx-auto grid max-w-210 grid-cols-1 gap-x-6 gap-y-5.5 sm:grid-cols-2">
        <Field label="First Name" size="profile" error={errors.firstName}>
          {({ id, errorId, invalid }) => (
            <TextInput id={id} name="firstName" fieldSize="profile" autoComplete="given-name" defaultValue={firstName} invalid={invalid} errorId={errorId} />
          )}
        </Field>
        <Field label="Last Name" size="profile" error={errors.lastName}>
          {({ id, errorId, invalid }) => (
            <TextInput id={id} name="lastName" fieldSize="profile" autoComplete="family-name" defaultValue={lastName} invalid={invalid} errorId={errorId} />
          )}
        </Field>
        <Field label="Phone Number" size="profile" error={errors.phone}>
          {({ id, errorId, invalid }) => (
            <TextInput
              id={id}
              name="phone"
              type="tel"
              fieldSize="profile"
              autoComplete="tel-national"
              placeholder="555 555 5555"
              defaultValue={phone}
              invalid={invalid}
              errorId={errorId}
              leading={
                <span className="flex h-full items-center gap-1.5 border-r border-line px-3 font-sans text-ui font-medium leading-none whitespace-nowrap text-ink-soft">
                  +1
                  <ChevronDown size={13} strokeWidth={2} className="text-muted" aria-hidden />
                </span>
              }
            />
          )}
        </Field>
        <Field label="Email" size="profile" error={errors.email}>
          {({ id, errorId, invalid }) => (
            <TextInput id={id} name="email" type="email" fieldSize="profile" autoComplete="email" defaultValue={email} invalid={invalid} errorId={errorId} />
          )}
        </Field>
        <Field label="New Password" size="profile" error={errors.password}>
          {({ id, errorId, invalid }) => (
            <PasswordInput
              id={id}
              name="password"
              fieldSize="profile"
              autoComplete="new-password"
              placeholder="Minimum 8 characters long"
              invalid={invalid}
              errorId={errorId}
            />
          )}
        </Field>
        <Field label="Confirm Password" size="profile" error={errors.confirmPassword}>
          {({ id, errorId, invalid }) => (
            <PasswordInput
              id={id}
              name="confirmPassword"
              fieldSize="profile"
              autoComplete="new-password"
              placeholder="Minimum 8 characters long"
              invalid={invalid}
              errorId={errorId}
            />
          )}
        </Field>
      </div>

      <div className="mx-auto mt-8 flex max-w-210 justify-end">
        <PrimaryButton type="submit" pending={pending} pendingLabel="Saving…" className="h-12 px-8.5 text-body">
          Update Profile
        </PrimaryButton>
      </div>
    </form>
  );
}
