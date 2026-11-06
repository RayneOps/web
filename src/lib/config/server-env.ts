// Enquiries, general contact, and privacy requests go to ENQUIRY_RECIPIENT, or the RayneOps headquarters inbox if unset.
// CONTACT_RECIPIENT_EMAIL is not read anywhere in the code.
export function enquiryRecipient(env: NodeJS.ProcessEnv = process.env): string {
  return env.ENQUIRY_RECIPIENT?.trim() || "rayneops.hq@gmail.com";
}
