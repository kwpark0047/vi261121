const buckets = new Map<string, { count: number; resetAt: number }>();
let warnedMissingStore = false;

export function getRequestKey(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || request.headers.get('x-real-ip')?.trim()
    || 'anonymous';
}

function limitedResponse(resetAt: number): Response {
  const retryAfter = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
  return Response.json(
    { error: 'Too many requests. Please try again later.', errorCode: 'RATE_LIMITED' },
    { status: 429, headers: { 'Retry-After': String(retryAfter) } },
  );
}

async function durableCount(key: string, windowMs: number): Promise<{ count: number; resetAt: number } | null> {
  const base = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!base || !token) return null;
  const encoded = encodeURIComponent(key);
  const headers = { Authorization: `Bearer ${token}` };
  const incr = await fetch(`${base}/incr/${encoded}`, { headers });
  if (!incr.ok) throw new Error(`Upstash INCR failed: ${incr.status}`);
  const body = await incr.json() as { result?: number };
  const count = Number(body.result);
  if (!Number.isFinite(count)) throw new Error('Upstash returned an invalid counter');
  if (count === 1) {
    const expire = await fetch(`${base}/expire/${encoded}/${Math.ceil(windowMs / 1000)}`, { headers });
    if (!expire.ok) throw new Error(`Upstash EXPIRE failed: ${expire.status}`);
  }
  return { count, resetAt: Date.now() + windowMs };
}

export async function rateLimit(request: Request, limit: number, windowMs: number): Promise<Response | null> {
  const key = `w-vibe:ratelimit:${getRequestKey(request)}:${limit}:${windowMs}`;
  try {
    const durable = await durableCount(key, windowMs);
    if (durable) return durable.count > limit ? limitedResponse(durable.resetAt) : null;
  } catch (error) {
    console.error('Durable rate-limit store failed; using local fallback:', error);
  }

  if (!process.env.UPSTASH_REDIS_REST_URL && !warnedMissingStore) {
    warnedMissingStore = true;
    console.warn('UPSTASH_REDIS_REST_URL is not configured; rate limits are instance-local.');
  }
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }
  if (current.count >= limit) return limitedResponse(current.resetAt);
  current.count += 1;
  return null;
}
