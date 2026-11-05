// Business enquiries and privacy requests are delivered to the RayneOps headquarters inbox unless overridden.
export function enquiryRecipient(env: NodeJS.ProcessEnv = process.env): string {
  const configured = env.ENQUIRY_RECIPIENT?.trim() || env.BUSINESS_INQUIRY_EMAIL?.trim();
  return configured || "rayneops.hq@gmail.com";
}
