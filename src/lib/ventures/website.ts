// Returns a venture's verified public URL, or null when none is configured or the value is not
// an https address. A null result means the "Visit Website" action stays disabled as Coming Soon.
export function getVentureWebsite(
  envKey: string,
  env: Record<string, string | undefined> = process.env,
): string | null {
  const raw = env[envKey]?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}
