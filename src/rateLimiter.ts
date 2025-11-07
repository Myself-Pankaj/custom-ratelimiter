import type { Request, Response, NextFunction } from "express";

class RateLimiter {
  private buckets: Map<
    string,
    { tokens: number; lastRefill: number; lastRequestTime: number }
  > = new Map();

  constructor(
    private capacity: number,
    private refillrate: number,
    private ttl: number = 60_000
  ) {}

  public allowRequest(ip: string) {
    //check for fist time
    const now = Date.now();

    let bucket = this.buckets.get(ip);

    if (this.buckets.size > 500) {
      this.cleanUp(now);
    }

    if (!bucket) {
      bucket = { tokens: this.capacity, lastRefill: now, lastRequestTime: now };
    }
    //do refill
    const time_passed = (now - bucket.lastRefill) / 1000;
    const tokenToAdd = time_passed * this.refillrate;

    bucket.tokens = Math.min(this.capacity, bucket.tokens + tokenToAdd);
    bucket.lastRefill = now;
    bucket.lastRequestTime = now;

    //pass if it is valid or  throw error if it is invalid
    if (bucket.tokens >= 1) {
      bucket.tokens -= 1;
      this.buckets.set(ip, bucket);
      return true;
    } else {
      this.buckets.set(ip, bucket);
      return false;
    }
  }

  private cleanUp(now: number) {
    for (const [ip, bucket] of this.buckets.entries()) {
      if (now - bucket.lastRequestTime > this.ttl) {
        this.buckets.delete(ip);
      }
    }
  }
}

const MAX_REQUEST = 5;
const REFILL_RATE = 1;
const limiter = new RateLimiter(MAX_REQUEST, REFILL_RATE);
export const ratelimiter = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const ip = req.ip || req.connection.remoteAddress || "unknown";

  if (limiter.allowRequest(ip)) {
    next();
  } else {
    console.log(`${ip} is blocked due to token ended`);
    res.status(429).json({ error: "Too Many Requests" });
  }
};
