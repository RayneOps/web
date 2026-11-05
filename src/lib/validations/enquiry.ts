import { z } from "zod";

// Project categories follow what RayneOps Solutions currently delivers. Keep in sync with the
// service catalog in src/lib/data/services.ts when that is reconciled.
export const ENQUIRY_CATEGORIES = [
  "GTM: Managed AI GTM",
  "GTM: GTM Technology",
  "AI Automation: Customer enquiries",
  "AI Automation: Agents & task automation",
  "AI Automation: Business integrations",
  "AI Automation: Document & knowledge",
  "AI Automation: Digital workplace",
  "AI Automation: Custom AI applications",
  "Not sure yet",
] as const;

export const ENQUIRY_BUDGETS = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Prefer not to say",
] as const;

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  workEmail: z.string().trim().email("Enter a valid work email address.").max(254),
  organization: z.string().trim().max(200).optional().or(z.literal("")),
  projectCategory: z.enum(ENQUIRY_CATEGORIES, { message: "Select a project category." }),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Describe the project in at least 20 characters.")
    .max(4000),
  timeline: z.string().trim().max(120).optional().or(z.literal("")),
  budgetRange: z.enum(ENQUIRY_BUDGETS).optional().or(z.literal("")),
  consent: z.literal(true, { message: "Please agree before sending your enquiry." }),
  website: z.string().max(500).optional().or(z.literal("")),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;
