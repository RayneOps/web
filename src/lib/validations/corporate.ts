import { z } from "zod";

import { PRIVACY_REQUEST_TYPES } from "@/lib/privacy/requests";

// Honeypot fields are accepted by the schema. The route answers a filled honeypot with a
// generic success so automated submitters get no signal that they were detected.
const honeypot = z.string().max(500).optional().or(z.literal(""));

const emailField = z.string().trim().email("Enter a valid email address.").max(254);

export const newsletterSchema = z.object({
  email: emailField,
  consent: z.literal(true, { message: "Please confirm you want to receive RayneOps Insights." }),
  website: honeypot,
});

export const newsletterUnsubscribeSchema = z.object({
  email: emailField,
  website: honeypot,
});

export const privacyRequestSchema = z.object({
  email: emailField,
  requestType: z.enum(PRIVACY_REQUEST_TYPES, { message: "Select a request type." }),
  details: z.string().trim().max(2000).optional().or(z.literal("")),
  website: honeypot,
});

export type NewsletterFormValues = z.infer<typeof newsletterSchema>;
export type PrivacyRequestFormValues = z.infer<typeof privacyRequestSchema>;
