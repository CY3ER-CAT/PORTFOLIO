import { z } from "zod";

/** Shared by the client form and the API route so both validate identically. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Name is too long."),
  email: z.string().trim().max(254, "Email is too long.").email("Please enter a valid email."),
  subject: z.string().trim().min(3, "Subject is too short.").max(120, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(20, "Message should be at least 20 characters.")
    .max(5000, "Message is too long (5,000 characters max)."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const contactRequestSchema = contactSchema.extend({
  /** Honeypot — real users never see or fill this. */
  website: z.string().max(0).optional().default(""),
  /** Epoch ms when the form was rendered; used for a minimum fill-time check. */
  startedAt: z.number().int().positive(),
});

export function fieldErrors(error: z.ZodError) {
  const out: Partial<Record<keyof ContactInput, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof ContactInput;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
