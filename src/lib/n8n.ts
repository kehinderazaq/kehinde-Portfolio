// Server-only helpers for talking to n8n. Never import this from a client component.

const hits = new Map<string, number[]>();

/** Best-effort limit: memory is per server instance, so also cap spend with your AI provider. */
const isRateLimited = (key: string, limit: number, windowMs: number) => {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }
  hits.set(key, [...recent, now]);
  return false;
};

const isSameOrigin = (request: Request) => {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get('host');
  } catch {
    return false;
  }
};

export const fail = (error: string, status: number) => Response.json({ error }, { status });

/** Checks origin, rate limit and body. Returns the parsed body, or a Response to send back. */
export const readRequest = async (
  request: Request,
  { name, limit, windowMs, maxBytes }: { name: string; limit: number; windowMs: number; maxBytes: number },
): Promise<Record<string, unknown> | Response> => {
  if (!isSameOrigin(request)) return fail('Request not allowed.', 403);

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (isRateLimited(`${name}:${ip}`, limit, windowMs)) {
    return fail('Too many messages. Please try again in a few minutes.', 429);
  }

  try {
    const raw = await request.text();
    if (raw.length > maxBytes) return fail('That message is too long.', 413);
    const body: unknown = JSON.parse(raw);
    if (body && typeof body === 'object' && !Array.isArray(body)) return body as Record<string, unknown>;
  } catch {
    // handled below
  }
  return fail('Invalid request.', 400);
};

export const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

/** Posts JSON to an n8n webhook and returns the raw response text. Throws on failure. */
export const callN8n = async (url: string, payload: unknown, timeoutMs: number) => {
  const secret = process.env.N8N_WEBHOOK_SECRET;
  // Webhook nodes check the header; the Chat Trigger only supports Basic Auth (user "website", password = secret).
  const auth = secret
    ? { 'x-webhook-secret': secret, Authorization: `Basic ${Buffer.from(`website:${secret}`).toString('base64')}` }
    : {};
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...auth },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) throw new Error(`n8n responded with ${response.status}`);
  return response.text();
};
