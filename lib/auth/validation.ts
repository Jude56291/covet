import { z } from "zod";

/**
 * Auth input schemas. Shared by the server actions (source of truth) and the
 * client forms (instant inline errors). Never trust the client copy alone.
 */

const email = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Email is required")
  .pipe(z.email("Enter a valid email address"));

// bcrypt only uses the first 72 bytes of a password, so cap it there.
export const passwordRules = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(72, "Password must be 72 characters or fewer")
  .regex(/[A-Za-z]/, "Password must contain a letter")
  .regex(/[0-9]/, "Password must contain a number");

const name = z
  .string()
  .trim()
  .min(2, "Name must be at least 2 characters")
  .max(80, "Name must be 80 characters or fewer");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required").max(72, "Invalid email or password"),
  remember: z.boolean().default(false),
});

export const customerRegisterSchema = z.object({
  name,
  email,
  password: passwordRules,
  terms: z.literal(true, { error: "You must accept the Terms and Privacy Policy" }),
});

export const vendorAccountSchema = z
  .object({
    email,
    phone: z
      .string()
      .trim()
      .regex(/^[0-9\s\-().]{7,20}$/, "Enter a valid phone number"),
    password: passwordRules,
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export const vendorStoreSchema = z.object({
  name,
  storeName: z
    .string()
    .trim()
    .min(2, "Store name must be at least 2 characters")
    .max(60, "Store name must be 60 characters or fewer"),
});

export const vendorRegisterSchema = vendorAccountSchema.and(vendorStoreSchema);

export type LoginInput = z.input<typeof loginSchema>;
export type CustomerRegisterInput = z.input<typeof customerRegisterSchema>;
export type VendorRegisterInput = z.input<typeof vendorRegisterSchema>;

/** Field → first error message, for inline form errors. */
export type FieldErrors = Partial<Record<string, string>>;

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
