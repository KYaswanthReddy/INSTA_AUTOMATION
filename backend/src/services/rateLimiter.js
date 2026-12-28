/**
 * Sliding-window per-account rate limiter to keep automated DM replies
 * within Instagram Graph API safety thresholds.
 */
export class AccountRateLimiter {
  /**
   * @param {number} maxPerMinute
   */
  constructor(maxPerMinute = 30) {
    this.maxPerMinute = maxPerMinute;
    this.windows = new Map();
  }

  /**
   * Check whether an account can safely dispatch another DM right now.
   * @param {string} accountId
   * @param {number} [now]
   * @returns {{ allowed: boolean, remaining: number, retryAfterMs: number }}
   */
  consume(accountId, now = Date.now()) {
    const cutoff = now - 60_000;
    const timestamps = (this.windows.get(accountId) || []).filter((ts) => ts > cutoff);

    if (timestamps.length >= this.maxPerMinute) {
      const oldest = timestamps[0];
      return {
        allowed: false,
        remaining: 0,
        retryAfterMs: Math.max(0, oldest + 60_000 - now),
      };
    }

    timestamps.push(now);
    this.windows.set(accountId, timestamps);

    return {
      allowed: true,
      remaining: this.maxPerMinute - timestamps.length,
      retryAfterMs: 0,
    };
  }
}
