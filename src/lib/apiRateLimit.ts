const buckets = new Map<string, { count: number; resetAt: number }>();

export function getRequestKey(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || request.headers.get('x-real-ip')?.trim()
    || 'anonymous';
}

export function rateLimit(request: Request, limit: number, windowMs: number): Response | null {
  const now = Date.now();
  const key = `${getRequestKey(request)}:${limit}:${windowMs}`;
  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }
  if (current.count >= limit) {
    const retryAfter = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    return Response.json(
      { error: 'Too many requests. Please try again later.', errorCode: 'RATE_LIMITED' },
      { status: 429, headers: { 'Retry-After': String(retryAfter) } },
    );
  }
  current.count += 1;
  return null;
}
