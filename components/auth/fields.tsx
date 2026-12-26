"use client";

import { useId, useState, type ComponentProps, type ReactNode } from "react";
import { Check, Eye, EyeOff, LoaderCircle } from "lucide-react";

/**
 * Auth form primitives. Three densities, matching the three mockups:
 *  - "store":  customer login/register (50px fields, 600 labels)
 *  - "vendor": vendor login            (52px fields, 500 labels)
 *  - "compact": vendor register grid   (48px fields, 600 small labels)
 *  - "profile": customer profile form  (48px fields, 600 labels)
 */
export type FieldSize = "store" | "vendor" | "compact" | "profile";

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

const labelBySize: Record<FieldSize, string> = {
  store: "mb-2.25 text-ui font-semibold",
  vendor: "mb-2.5 text-ui font-medium",
  compact: "mb-2.25 text-small font-semibold",
  profile: "mb-2.25 text-ui font-semibold",
};

const boxBySize: Record<FieldSize, string> = {
  store: "h-12.5 rounded-md",
  vendor: "h-13 rounded-md",
  compact: "h-12 rounded-md",
  profile: "h-12 rounded-md",
};

const inputPadBySize: Record<FieldSize, string> = {
  store: "px-3.75 text-body",
  vendor: "px-4 text-body",
  compact: "px-3.5 text-ui-lg",
  profile: "px-3.75 text-body",
};

const boxBase =
  "flex w-full items-center overflow-hidden border bg-bg-subtle transition-[border-color,box-shadow,background-color] duration-200 focus-within:bg-surface";
const boxOk = "border-line focus-within:border-iris-500 focus-within:ring-3 focus-within:ring-iris-100";
const boxErr = "border-error-solid focus-within:border-error-solid focus-within:ring-3 focus-within:ring-error-bg";
const inputBase =
  "h-full min-w-0 flex-1 border-none bg-transparent font-sans leading-none text-ink outline-none";

type FieldProps = {
  label: ReactNode;
  error?: string;
  required?: boolean;
  size?: FieldSize;
  /** Content rendered at the right of the label row (e.g. a link). */
  aside?: ReactNode;
  className?: string;
  children: (ids: { id: string; errorId: string; invalid: boolean }) => ReactNode;
};

export function Field({ label, error, required, size = "store", aside, className, children }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const labelEl = (
    <label htmlFor={id} className={cx("block font-sans leading-none text-ink-soft", aside ? "" : labelBySize[size])}>
      {label}
      {required && <span className="text-error-solid"> *</span>}
    </label>
  );
  return (
    <div className={className}>
      {aside ? (
        <div className={cx("flex items-center justify-between", labelBySize[size].split(" ")[0])}>
          {labelEl}
          {aside}
        </div>
      ) : (
        labelEl
      )}
      {children({ id, errorId, invalid: Boolean(error) })}
      {error && (
        <p id={errorId} role="alert" className="mt-2 font-sans text-small leading-snug text-error">
          {error}
        </p>
      )}
    </div>
  );
}

type InputProps = Omit<ComponentProps<"input">, "size"> & {
  fieldSize?: FieldSize;
  invalid?: boolean;
  errorId?: string;
  /** Rendered inside the field box, before the input (e.g. "+1" prefix). */
  leading?: ReactNode;
};

export function TextInput({ fieldSize = "store", invalid, errorId, leading, className, ...rest }: InputProps) {
  return (
    <div className={cx(boxBase, boxBySize[fieldSize], invalid ? boxErr : boxOk, className)}>
      {leading}
      <input
        {...rest}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        className={cx(inputBase, inputPadBySize[fieldSize])}
      />
    </div>
  );
}

export function PasswordInput({ fieldSize = "store", invalid, errorId, className, ...rest }: Omit<InputProps, "type" | "leading">) {
  const [show, setShow] = useState(false);
  const Icon = show ? Eye : EyeOff;
  return (
    <div className={cx(boxBase, boxBySize[fieldSize], invalid ? boxErr : boxOk, className)}>
      <input
        {...rest}
        type={show ? "text" : "password"}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        className={cx(inputBase, inputPadBySize[fieldSize])}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide password" : "Show password"}
        aria-pressed={show}
        className="flex h-full cursor-pointer items-center px-3.5 text-muted-soft transition-colors hover:text-muted focus-visible:text-iris-500 focus-visible:outline-none"
      >
        <Icon size={fieldSize === "compact" ? 17 : 18} strokeWidth={2} />
      </button>
    </div>
  );
}

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & { label: ReactNode; invalid?: boolean; align?: "center" | "start" };

export function Checkbox({ label, invalid, align = "center", className, ...rest }: CheckboxProps) {
  return (
    <label className={cx("flex cursor-pointer gap-2.25", align === "start" ? "items-start" : "items-center", className)}>
      <input type="checkbox" className="peer sr-only" {...rest} />
      <span
        aria-hidden
        className={cx(
          "flex size-4.75 flex-none items-center justify-center rounded-xs border-[1.5px] bg-surface text-transparent transition-colors",
          "peer-checked:border-iris-500 peer-checked:bg-iris-500 peer-checked:text-white",
          "peer-focus-visible:ring-3 peer-focus-visible:ring-iris-100",
          align === "start" && "mt-px",
          invalid ? "border-error-solid" : "border-line-strong",
        )}
      >
        <Check size={12} strokeWidth={3} />
      </span>
      {label}
    </label>
  );
}

type ButtonProps = ComponentProps<"button"> & { pending?: boolean; pendingLabel?: string };

/** Primary iris button with a built-in pending state. Size/shape come from className. */
export function PrimaryButton({ pending, pendingLabel, children, className, disabled, ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      className={cx(
        "flex cursor-pointer items-center justify-center gap-2 rounded-md bg-iris-500 font-display font-bold leading-none text-white transition-colors duration-200",
        "hover:bg-iris-600 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-iris-200",
        "disabled:cursor-not-allowed disabled:bg-iris-300",
        className,
      )}
    >
      {pending && <LoaderCircle size={17} className="animate-spin" aria-hidden />}
      {pending ? (pendingLabel ?? children) : children}
    </button>
  );
}
