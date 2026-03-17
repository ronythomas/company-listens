import { z } from "zod";

// Rejects strings that contain HTML tags or common injection patterns.
// This is a belt-and-suspenders check — Drizzle uses parameterized queries
// (no SQL injection risk) and Next.js JSX escapes output (no XSS risk), but
// we still reject these at the input boundary to keep stored data clean.
const noCodeInjection = (value: string) =>
  !/<[a-z/!]/i.test(value) &&           // no HTML/XML tags
  !/javascript\s*:/i.test(value) &&      // no javascript: URIs
  !/data\s*:/i.test(value) &&            // no data: URIs
  !/on\w+\s*=/i.test(value);            // no inline event handlers (onerror=, onclick=, …)

export const MESSAGE_MAX = 1000;

export const feedbackSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters")
    .refine(noCodeInjection, { message: "Name contains invalid characters" }),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(MESSAGE_MAX, `Message must be ${MESSAGE_MAX} characters or fewer`)
    .refine(noCodeInjection, { message: "Message contains invalid characters" }),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;
