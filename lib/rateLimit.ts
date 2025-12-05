import { RateLimiterMemory } from "rate-limiter-flexible";

export const otpLimiter = new RateLimiterMemory({
  points: 3,
  duration: 60 * 5,
}); // 3 tries / 5 minutes

export async function consumeOtpLimit(key: string) {
  try {
    await otpLimiter.consume(key);
    return true;
  } catch {
    return false;
  }
}
