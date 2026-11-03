// Server-only configuration. Secrets are read here and never exposed to client bundles.
// Each accessor returns null or a safe default when the value is missing or too short, so
// callers can show an "unavailable" state instead of pretending the service works.

const MIN_SECRET_LENGTH = 32;

function secret(env: NodeJS.ProcessEnv, name: string, minLength = MIN_SECRET_LENGTH): string | null {
  const value = env[name]?.trim() ?? "";
  return value.length >= minLength ? value : null;
}

export function cronSecret(env: NodeJS.ProcessEnv = process.env) {
  return secret(env, "CRON_SECRET", 16);
}

export function raynechatIntegrationSecret(env: NodeJS.ProcessEnv = process.env) {
  return secret(env, "RAYNECHAT_INTEGRATION_SECRET");
}

// Invitations are sent only when this flag is explicitly "true" AND the cohort is authorized.
export function invitationsEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.RAYNECHAT_INVITATIONS_ENABLED === "true";
}

// Double opt-in is on unless explicitly disabled.
export function newsletterDoubleOptIn(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.NEWSLETTER_DOUBLE_OPT_IN !== "false";
}

export function analyticsProviderId(env: NodeJS.ProcessEnv = process.env): string | null {
  const id = env.NEXT_PUBLIC_ANALYTICS_ID?.trim();
  return id ? id : null;
}
