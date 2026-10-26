import { afterEach, describe, expect, it, vi } from "vitest";

describe("rate-limit (in-memory fallback, no Upstash env vars)", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("allows requests under the limit and blocks the 6th within the window", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    const { isRateLimited } = await import("./rate-limit");

    const key = "fallback-key-1";
    const results = [];
    for (let i = 0; i < 6; i++) {
      results.push(await isRateLimited(key));
    }

    expect(results.slice(0, 5)).toEqual([false, false, false, false, false]);
    expect(results[5]).toBe(true);
  });

  it("tracks separate keys independently", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    const { isRateLimited } = await import("./rate-limit");

    expect(await isRateLimited("fallback-key-a")).toBe(false);
    expect(await isRateLimited("fallback-key-b")).toBe(false);
  });

  it("rejects a duplicate fingerprint within the duplicate window", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    const { isDuplicateSubmission } = await import("./rate-limit");

    const fingerprint = "fingerprint-1";
    expect(await isDuplicateSubmission(fingerprint)).toBe(false);
    expect(await isDuplicateSubmission(fingerprint)).toBe(true);
  });
});

describe("rate-limit (Upstash-backed, env vars present)", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.doUnmock("@upstash/redis");
    vi.doUnmock("@upstash/ratelimit");
    vi.resetModules();
  });

  it("delegates isRateLimited to the Upstash Ratelimit client", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://example.upstash.io");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-token");

    const limit = vi.fn().mockResolvedValueOnce({ success: true }).mockResolvedValueOnce({ success: false });

    vi.doMock("@upstash/redis", () => ({
      Redis: class {
        set = vi.fn();
      },
    }));
    vi.doMock("@upstash/ratelimit", () => ({
      Ratelimit: class {
        limit = limit;
        static slidingWindow = vi.fn();
      },
    }));

    const { isRateLimited } = await import("./rate-limit");

    expect(await isRateLimited("upstash-key")).toBe(false);
    expect(await isRateLimited("upstash-key")).toBe(true);
    expect(limit).toHaveBeenCalledTimes(2);
  });

  it("delegates isDuplicateSubmission to a Redis SET NX call", async () => {
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://example.upstash.io");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-token");

    const set = vi.fn().mockResolvedValueOnce("OK").mockResolvedValueOnce(null);

    vi.doMock("@upstash/redis", () => ({
      Redis: class {
        set = set;
      },
    }));
    vi.doMock("@upstash/ratelimit", () => ({
      Ratelimit: class {
        limit = vi.fn();
        static slidingWindow = vi.fn();
      },
    }));

    const { isDuplicateSubmission } = await import("./rate-limit");

    expect(await isDuplicateSubmission("fp-1")).toBe(false);
    expect(await isDuplicateSubmission("fp-1")).toBe(true);
    expect(set).toHaveBeenCalledWith(
      "rayneops:contact:dedupe:fp-1",
      expect.any(Number),
      { nx: true, px: 2 * 60 * 1000 },
    );
  });
});
