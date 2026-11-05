import { z } from "zod";

export const inquiryTypes = [
  "AI Automation Project",
  "Custom Software",
  "Product Partnership",
  "General Business Inquiry",
  "Other",
] as const;

export const serviceInterests = [
  "AI Automation: Customer Enquiry & Communication Automation",
  "AI Automation: AI Agents & Task Automation",
  "AI Automation: Business Systems Integration",
  "AI Automation: Document & Knowledge Automation",
  "AI Automation: Digital Workplace Solutions",
  "AI Automation: Custom AI Systems",
  "GTM: Managed AI GTM",
  "GTM: GTM Technology",
  "Not sure yet",
] as const;

export const budgetRanges = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Prefer not to say",
] as const;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(200),
  organization: z.string().trim().max(200).optional().or(z.literal("")),
  inquiryType: z.enum(inquiryTypes, {
    message: "Select an inquiry type.",
  }),
  serviceInterest: z.enum(serviceInterests).optional().or(z.literal("")),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Tell us a bit more about the project (at least 20 characters).")
    .max(4000),
  budgetRange: z.enum(budgetRanges).optional().or(z.literal("")),
  consent: z.literal(true, {
    message: "You must agree before submitting this form.",
  }),
  // Honeypot field: real users never see or fill this in; bots usually do.
  // Deliberately unconstrained here — a filled value is checked at the API
  // route and answered with a fake success, not a validation error, so it
  // doesn't tip off automated submitters.
  company_website: z.string().max(500).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
