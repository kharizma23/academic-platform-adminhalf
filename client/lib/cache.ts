/**
 * Simple in-memory cache with TTL for API calls.
 * Prevents redundant fetches when navigating between tabs.
 */

interface CacheEntry {
  data: any;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry>();

const DEFAULT_TTL = 60_000; // 60 seconds

export function getCached(key: string): any | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

export function setCache(key: string, data: any, ttl = DEFAULT_TTL) {
  cache.set(key, { data, expiresAt: Date.now() + ttl });
}

export function invalidateCache(key?: string) {
  if (key) cache.delete(key);
  else cache.clear();
}

/**
 * Cached fetch wrapper — returns cached result if fresh, otherwise fetches.
 */
export async function cachedFetch(url: string, options?: RequestInit, ttl = DEFAULT_TTL): Promise<any> {
  const cacheKey = url;
  const cached = getCached(cacheKey);
  if (cached !== null) return cached;

  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status} ${url}`);
  const data = await res.json();
  setCache(cacheKey, data, ttl);
  return data;
}
