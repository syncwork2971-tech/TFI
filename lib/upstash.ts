import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

// Provide a dummy redis when env args are not present to avoid build-time errors
const getRedisClient = () => {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_URL.includes('upstash.io')) {
    return Redis.fromEnv()
  }
  // Fallback dummy for build time or local dev without redis
  return {
    eval: async () => [0, 0],
  } as unknown as Redis
}

export const ratelimit = new Ratelimit({
  redis: getRedisClient(),
  limiter: Ratelimit.slidingWindow(5, '10 m'),
})
