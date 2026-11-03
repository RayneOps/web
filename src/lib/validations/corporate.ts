import { z } from "zod";

import { PRIVACY_REQUEST_TYPES } from "@/lib/privacy/service";

// Honeypot fields are accepted by the schema. The route answers a filled honeypot with a
// generic success so automated submitters get no signal that they were detected.
const honeypot = z.string().max(500).optional().or(z.literal(""));

const emailField = z.string().trim().email("Enter a valid email address.").max(254);

export const applicationSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  email: emailField,
  organization: z.string().trim().max(200).optional().or(z.literal("")),
  role: z.string().trim().max(120).optional().or(z.literal("")),
  intendedUse: z
    .string()
    .trim()
    .min(10, "Tell us a little more about how you plan to use RayneChat (at least 10 characters).")
    .max(2000),
  experienceLevel: z
    .enum(["beginner", "intermediate", "advanced", "professional"])
    .optional()
    .or(z.literal("")),
  consentTerms: z.literal(true, { message: "You must accept the early-access terms to apply." }),
  consentMarketing: z.boolean().optional(),
  website: honeypot,
});

export const newsletterSchema = z.object({
  email: emailField,
  consent: z.literal(true, { message: "Please confirm you want to receive RayneOps Weekly." }),
  topics: z
    .object({
      ai_tools: z.boolean().optional(),
      open_source: z.boolean().optional(),
      engineering: z.boolean().optional(),
      technology_news: z.boolean().optional(),
    })
    .optional(),
  website: honeypot,
});

export const privacyRequestSchema = z.object({
  email: emailField,
  requestType: z.enum(PRIVACY_REQUEST_TYPES, { message: "Select a request type." }),
  details: z.string().trim().max(2000).optional().or(z.literal("")),
  website: honeypot,
});

const manageToken = z.string().min(20).max(200);

export const manageActionSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("withdraw"), token: manageToken }),
  z.object({
    action: z.literal("feedback"),
    token: manageToken,
    rating: z.number().int().min(1).max(5).optional(),
    body: z.string().trim().min(1, "Please add your feedback.").max(4000),
  }),
  z.object({
    action: z.literal("testimonial"),
    token: manageToken,
    body: z.string().trim().min(10, "Testimonials need at least 10 characters.").max(1000),
    displayName: z.string().trim().max(120).optional().or(z.literal("")),
    // Publication is a separate, explicit permission. Submitting a testimonial alone never publishes it.
    publicationPermission: z.boolean(),
  }),
  z.object({
    action: z.literal("continuation"),
    token: manageToken,
    interest: z.enum(["yes", "maybe", "no"]),
    notes: z.string().trim().max(1000).optional().or(z.literal("")),
  }),
]);

export type ApplicationFormValues = z.infer<typeof applicationSchema>;
export type NewsletterFormValues = z.infer<typeof newsletterSchema>;
export type PrivacyRequestFormValues = z.infer<typeof privacyRequestSchema>;
