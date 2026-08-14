/**
 * In-memory, single-instance rate limiting — no Redis/Upstash is
 * provisioned (SQLite-scale deployment today, ADR-008/027), so this is a
 * pragmatic floor against casual credential stuffing, not a distributed
 * guarantee: it resets on every restart/redeploy and does not share state
 * across multiple server instances. Revisit with a shared store (Upstash
 * Ratelimit, a Redis `INCR`) before running more than one instance.
 *
 * Bounded at `maxEntries` so an attacker cycling through unique keys
 * (random emails, spoofed IPs) can't grow this into a memory leak — the
 * whole table is dropped and rebuilt rather than tracked per-entry, which
 * is a rare, cheap event at this scale.
 */
type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
const maxEntries = 10_000;

export function checkRateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();

  if (buckets.size > maxEntries) buckets.clear();

  const bucket = buckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (bucket.count >= limit) return false;
  bucket.count += 1;
  return true;
}

/**
 * Read-only: reports whether `key` is currently exhausted, without
 * consuming an attempt. For a caller that wants to react to a limit a
 * *different* call site enforces (`sign-in-action.ts` showing a distinct
 * "rate limited" message for a check `auth.ts`'s `authorize()` already
 * counted) — using `checkRateLimit` here would double-count the same
 * attempt against two call sites for one real login attempt.
 */
export function isRateLimited(key: string, limit: number): boolean {
  const bucket = buckets.get(key);
  if (!bucket || Date.now() > bucket.resetAt) return false;
  return bucket.count >= limit;
}
