/**
 * Rate limiting and duplicate-submission detection for the contact form.
 *
 * When `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set, both
 * checks are backed by Upstash Redis, so state is shared across server
 * instances and survives restarts/redeploys — see ENVIRONMENT.md.
 *
 * Without those variables, this falls back to the original in-memory
 * implementation: fine for local development and a single-instance
 * deployment, but it resets on redeploy and doesn't share state across
 * multiple instances.
 */
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

let redis: Redis | null = null;
let limiter: Ratelimit | null = null;

if (upstashUrl && upstashToken) {
  redis = new Redis({ url: upstashUrl, token: upstashToken });
  limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(MAX_REQUESTS, "10 m"),
    prefix: "rayneops:contact:ratelimit",
  });
} else {
  console.warn(
    "[rate-limit] UPSTASH_REDIS_REST_URL/UPSTASH_REDIS_REST_TOKEN are not set — " +
      "falling back to an in-memory rate limiter. This does not share state " +
      "across server instances and resets on restart/redeploy. See ENVIRONMENT.md.",
  );
}

const hits = new Map<string, number[]>();

function isRateLimitedInMemory(key: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(key) ?? []).filter(
    (timestamp) => now - timestamp < WINDOW_MS,
  );

  if (timestamps.length >= MAX_REQUESTS) {
    hits.set(key, timestamps);
    return true;
  }

  timestamps.push(now);
  hits.set(key, timestamps);
  return false;
}

/** Returns true if `key` (typically a client IP) has exceeded the request budget. */
export async function isRateLimited(key: string): Promise<boolean> {
  if (limiter) {
    const { success } = await limiter.limit(key);
    return !success;
  }

  return isRateLimitedInMemory(key);
}

const recentSubmissions = new Map<string, number>();

function isDuplicateSubmissionInMemory(fingerprint: string): boolean {
  const now = Date.now();
  const lastSeen = recentSubmissions.get(fingerprint);

  if (lastSeen && now - lastSeen < DUPLICATE_WINDOW_MS) {
    return true;
  }

  recentSubmissions.set(fingerprint, now);
  return false;
}

/** Rejects an identical submission (same fingerprint) made within the last 2 minutes. */
export async function isDuplicateSubmission(fingerprint: string): Promise<boolean> {
  if (redis) {
    const key = `rayneops:contact:dedupe:${fingerprint}`;
    // SET NX: only succeeds if the key doesn't already exist. A null result
    // means it was already there, i.e. this is a duplicate.
    const result = await redis.set(key, Date.now(), {
      nx: true,
      px: DUPLICATE_WINDOW_MS,
    });
    return result === null;
  }

  return isDuplicateSubmissionInMemory(fingerprint);
}
