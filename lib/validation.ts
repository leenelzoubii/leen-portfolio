import { z } from "zod";

export const CURRENCIES = ["USD", "JOD", "EUR"] as const;
export type Currency = (typeof CURRENCIES)[number];

export const baseRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "That name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Enter a valid email address, like name@example.com.")
    .max(200, "That email address is too long."),
  description: z
    .string()
    .trim()
    .min(30, "Please describe the project in at least 30 characters.")
    .max(4000, "Please keep the description under 4,000 characters."),
  budgetMin: z.coerce
    .number()
    .int("Use a whole number.")
    .positive("Minimum budget must be greater than 0.")
    .max(10_000_000, "That budget is too large."),
  budgetMax: z.coerce
    .number()
    .int("Use a whole number.")
    .positive("Maximum budget must be greater than 0.")
    .max(10_000_000, "That budget is too large."),
  currency: z.enum(CURRENCIES),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(0).optional().default(""),
});

export const requestSchema = baseRequestSchema.refine(
  (data) => data.budgetMax >= data.budgetMin,
  {
    message: "Maximum budget must be greater than or equal to the minimum.",
    path: ["budgetMax"],
  },
);

export type RequestInput = z.infer<typeof requestSchema>;
export type RequestField = keyof RequestInput;

export type FieldErrors = Partial<Record<RequestField, string>>;

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as RequestField | undefined;
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  return errors;
}
