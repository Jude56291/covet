import { z } from "zod";
import { passwordRules } from "@/lib/auth/validation";

/** Customer "Profile Info" form. Shared by the client form and the server action. */
export const profileSchema = z
  .object({
    firstName: z.string().trim().min(1, "First name is required").max(40, "First name must be 40 characters or fewer"),
    lastName: z.string().trim().max(40, "Last name must be 40 characters or fewer"),
    phone: z
      .string()
      .trim()
      .refine((v) => v === "" || /^[0-9\s\-().]{7,20}$/.test(v), "Enter a valid phone number"),
    email: z.string().trim().toLowerCase().min(1, "Email is required").pipe(z.email("Enter a valid email address")),
    // Empty = keep the current password.
    password: z.union([z.literal(""), passwordRules]),
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === "" || v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type ProfileInput = z.input<typeof profileSchema>;
