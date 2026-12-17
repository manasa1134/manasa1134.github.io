import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email is too long"),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message")
    .max(2000, "Message must be under 2000 characters"),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Builds the mailto: link that opens the visitor's mail app with the form prefilled. */
export function buildMailto(to: string, input: ContactInput): string {
  const subject = `Portfolio enquiry from ${input.name}`;
  const body = `${input.message}\n\nFrom: ${input.name}\nEmail: ${input.email}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}