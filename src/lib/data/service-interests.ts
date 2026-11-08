/** The single service-interest taxonomy, used by the enquiry form, its validation, emails and page links. */
export const SERVICE_INTERESTS = [
  { value: "agentic-ai", label: "Agentic AI systems" },
  { value: "business-automation", label: "Business automation" },
  { value: "gtm-engineering", label: "GTM engineering" },
  { value: "managed-gtm", label: "Managed GTM operations" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export type ServiceInterest = (typeof SERVICE_INTERESTS)[number]["value"];

export const SERVICE_INTEREST_VALUES = SERVICE_INTERESTS.map((item) => item.value) as [ServiceInterest, ...ServiceInterest[]];

export function serviceInterestLabel(value: ServiceInterest): string {
  return SERVICE_INTERESTS.find((item) => item.value === value)?.label ?? value;
}

export function isServiceInterest(value: string | null | undefined): value is ServiceInterest {
  return !!value && (SERVICE_INTEREST_VALUES as readonly string[]).includes(value);
}

export function contactHref(interest?: ServiceInterest): string {
  return interest ? `/contact?interest=${interest}` : "/contact";
}
