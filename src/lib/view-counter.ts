const KEY = "portfolio:views";

/**
 * Public home-page view counter, stored in Upstash Redis via its REST API
 * (plain fetch — no SDK). Accepts either the Upstash-native env names or the
 * Vercel KV aliases (same backend):
 *   UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN
 *   KV_REST_API_URL        / KV_REST_API_TOKEN
 * Unset/misconfigured → null, and every caller hides the counter (same
 * degrade-quietly pattern as the Discord widget).
 *
 * shortcut: counts every home load (refreshes and bots included) — it's a
 * vanity metric, not analytics. Upgrade to per-visitor dedupe only if it
 * ever needs to be trusted.
 */
function redisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

async function redis(path: string, init?: RequestInit) {
  const config = redisConfig();
  if (!config) return null;
  try {
    const res = await fetch(`${config.url}/${path}`, {
      ...init,
      headers: { Authorization: `Bearer ${config.token}` },
    });
    if (!res.ok) return null;
    const body = (await res.json()) as { result?: unknown };
    return body.result ?? null;
  } catch {
    return null;
  }
}

/** Current total. ISR-cached (60s) so pages stay static; null = hidden. */
export async function getViewCount(): Promise<number | null> {
  const result = await redis(`get/${encodeURIComponent(KEY)}`, {
    next: { revalidate: 60 },
  });
  const n = typeof result === "string" ? Number(result) : result;
  return typeof n === "number" && Number.isFinite(n) ? n : null;
}

/** Atomically add one home-page visit; returns the new total. */
export async function incrementViewCount(): Promise<number | null> {
  const result = await redis(`incr/${encodeURIComponent(KEY)}`, {
    method: "POST",
    cache: "no-store",
  });
  return typeof result === "number" ? result : null;
}
