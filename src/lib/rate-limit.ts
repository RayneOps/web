/**
 * Rate limiting and duplicate-submission detection for public forms.
 *
 * When `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set, both checks are backed
 * by Upstash Redis, so state is shared across server instances and survives restarts. Without
 * them the module falls back to an in-memory implementation that resets on restart and is not
 * shared across instances. See ENVIRONMENT.md.
 *
 * Each form uses its own scope, so one form's traffic cannot lock out another.
 */
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

const redis: Redis | null = upstashUrl && upstashToken ? new Redis({ url: upstashUrl, token: upstashToken }) : null;
const limiters = new Map<string, Ratelimit>();
let warned = false;

function warnOnce() {
  if (redis || warned) return;
  warned = true;
  console.warn(
    "[rate-limit] UPSTASH_REDIS_REST_URL/UPSTASH_REDIS_REST_TOKEN are not set; using an in-memory limiter that is not shared across instances.",
  );
}

function limiterFor(scope: string): Ratelimit | null {
  if (!redis) return null;
  let limiter = limiters.get(scope);
  if (!limiter) {
    limiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(MAX_REQUESTS, "10 m"),
      prefix: `rayneops:ratelimit:${scope}`,
    });
    limiters.set(scope, limiter);
  }
  return limiter;
}

const hits = new Map<string, number[]>();

function isRateLimitedInMemory(key: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(key) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS) {
    hits.set(key, timestamps);
    return true;
  }

  timestamps.push(now);
  hits.set(key, timestamps);
  return false;
}

/** Returns true if `key` (typically a client IP) has exceeded the request budget for `scope`. */
export async function isRateLimited(key: string, scope = "contact"): Promise<boolean> {
  warnOnce();
  const limiter = limiterFor(scope);
  if (limiter) {
    const { success } = await limiter.limit(`${scope}:${key}`);
    return !success;
  }

  return isRateLimitedInMemory(`${scope}:${key}`);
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
  warnOnce();
  if (redis) {
    const key = `rayneops:contact:dedupe:${fingerprint}`;
    // SET NX: only succeeds if the key doesn't already exist. A null result means it was already there.
    const result = await redis.set(key, Date.now(), {
      nx: true,
      px: DUPLICATE_WINDOW_MS,
    });
    return result === null;
  }

  return isDuplicateSubmissionInMemory(fingerprint);
}
